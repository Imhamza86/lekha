-- Local proof of concept only; not a production authentication implementation.
-- A trusted server must set app.user_id from a verified session per transaction.
-- Never accept this identity value directly from browser input.

BEGIN;
CREATE EXTENSION IF NOT EXISTS pgcrypto;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'lekha_app') THEN
    CREATE ROLE lekha_app NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOBYPASSRLS;
  END IF;
END
$$;

CREATE SCHEMA IF NOT EXISTS app;
REVOKE ALL ON SCHEMA app FROM PUBLIC;
GRANT USAGE ON SCHEMA app TO lekha_app;

CREATE TABLE IF NOT EXISTS app.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS app.businesses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS app.business_memberships (
  business_id UUID NOT NULL REFERENCES app.businesses(id) ON DELETE RESTRICT,
  user_id UUID NOT NULL REFERENCES app.users(id) ON DELETE RESTRICT,
  role TEXT NOT NULL CHECK (role IN ('owner')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (business_id, user_id)
);
CREATE TABLE IF NOT EXISTS app.customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES app.businesses(id) ON DELETE RESTRICT,
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (business_id, id)
);
CREATE TABLE IF NOT EXISTS app.transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES app.businesses(id) ON DELETE RESTRICT,
  customer_id UUID,
  kind TEXT NOT NULL CHECK (kind IN ('sale', 'expense', 'credit', 'payment')),
  amount_paise BIGINT NOT NULL CHECK (amount_paise > 0),
  occurred_on DATE NOT NULL DEFAULT CURRENT_DATE,
  idempotency_key UUID NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT transactions_customer_same_business_fk
    FOREIGN KEY (business_id, customer_id)
    REFERENCES app.customers (business_id, id) ON DELETE RESTRICT,
  CONSTRAINT transactions_credit_requires_customer
    CHECK (kind NOT IN ('credit', 'payment') OR customer_id IS NOT NULL),
  UNIQUE (business_id, idempotency_key)
);

CREATE OR REPLACE FUNCTION app.current_user_id()
RETURNS UUID LANGUAGE sql STABLE
AS $$ SELECT NULLIF(current_setting('app.user_id', true), '')::UUID $$;

-- SECURITY DEFINER avoids recursive RLS when policies inspect memberships.
-- Fixed search_path and schema-qualified objects are deliberate.
CREATE OR REPLACE FUNCTION app.is_business_member(target_business_id UUID)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, app
AS $$
  SELECT EXISTS (
    SELECT 1 FROM app.business_memberships m
    WHERE m.business_id = target_business_id
      AND m.user_id = app.current_user_id()
      AND m.status = 'active'
  )
$$;

REVOKE ALL ON FUNCTION app.current_user_id() FROM PUBLIC;
REVOKE ALL ON FUNCTION app.is_business_member(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION app.current_user_id() TO lekha_app;
GRANT EXECUTE ON FUNCTION app.is_business_member(UUID) TO lekha_app;

ALTER TABLE app.businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE app.business_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE app.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE app.transactions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS business_member_select ON app.businesses;
CREATE POLICY business_member_select ON app.businesses
  FOR SELECT TO lekha_app USING (app.is_business_member(id));
DROP POLICY IF EXISTS membership_self_select ON app.business_memberships;
CREATE POLICY membership_self_select ON app.business_memberships
  FOR SELECT TO lekha_app USING (user_id = app.current_user_id());
DROP POLICY IF EXISTS customer_member_access ON app.customers;
CREATE POLICY customer_member_access ON app.customers
  FOR ALL TO lekha_app
  USING (app.is_business_member(business_id))
  WITH CHECK (app.is_business_member(business_id));
DROP POLICY IF EXISTS transaction_member_access ON app.transactions;
CREATE POLICY transaction_member_access ON app.transactions
  FOR ALL TO lekha_app
  USING (app.is_business_member(business_id))
  WITH CHECK (app.is_business_member(business_id));

GRANT SELECT ON app.businesses, app.business_memberships TO lekha_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON app.customers, app.transactions TO lekha_app;
COMMIT;
