\set ON_ERROR_STOP on
SET ROLE lekha_app;

BEGIN;
SELECT set_config('app.user_id', '10000000-0000-4000-8000-000000000001', true);
DO $$
DECLARE visible_businesses INTEGER;
DECLARE visible_customers INTEGER;
BEGIN
  SELECT count(*) INTO visible_businesses FROM app.businesses;
  IF visible_businesses <> 1 THEN
    RAISE EXCEPTION 'FAIL: user A should see one business; saw %', visible_businesses;
  END IF;
  SELECT count(*) INTO visible_customers FROM app.customers;
  IF visible_customers <> 1 THEN
    RAISE EXCEPTION 'FAIL: user A should see one customer; saw %', visible_customers;
  END IF;
  IF EXISTS (SELECT 1 FROM app.customers WHERE id = 'b2000000-0000-4000-8000-000000000002') THEN
    RAISE EXCEPTION 'FAIL: user A can read user B customer';
  END IF;
END
$$;

DO $$
BEGIN
  BEGIN
    INSERT INTO app.customers (business_id, name)
    VALUES ('b0000000-0000-4000-8000-000000000002', 'Should be rejected');
    RAISE EXCEPTION 'FAIL: cross-business insert unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END
$$;

DO $$
BEGIN
  BEGIN
    INSERT INTO app.transactions (business_id, customer_id, kind, amount_paise, idempotency_key)
    VALUES (
      'a0000000-0000-4000-8000-000000000001',
      'b2000000-0000-4000-8000-000000000002',
      'credit', 5000, 'a3000000-0000-4000-8000-000000000003'
    );
    RAISE EXCEPTION 'FAIL: cross-business customer reference unexpectedly succeeded';
  EXCEPTION WHEN foreign_key_violation THEN NULL;
  END;
END
$$;
ROLLBACK;

-- Verify the second tenant is isolated in the opposite direction too.
BEGIN;
SELECT set_config('app.user_id', '20000000-0000-4000-8000-000000000002', true);
DO $body$
DECLARE visible_businesses INTEGER;
DECLARE visible_customers INTEGER;
BEGIN
  SELECT count(*) INTO visible_businesses FROM app.businesses;
  IF visible_businesses <> 1 THEN
    RAISE EXCEPTION 'FAIL: user B should see one business; saw %', visible_businesses;
  END IF;
  SELECT count(*) INTO visible_customers FROM app.customers;
  IF visible_customers <> 1 THEN
    RAISE EXCEPTION 'FAIL: user B should see one customer; saw %', visible_customers;
  END IF;
  IF EXISTS (SELECT 1 FROM app.customers WHERE id = 'a1000000-0000-4000-8000-000000000001') THEN
    RAISE EXCEPTION 'FAIL: user B can read user A customer';
  END IF;
END
$body$;
ROLLBACK;

BEGIN;
SELECT set_config('app.user_id', '', true);
DO $$
BEGIN
  IF (SELECT count(*) FROM app.businesses) <> 0 THEN
    RAISE EXCEPTION 'FAIL: anonymous database session can read businesses';
  END IF;
END
$$;
ROLLBACK;

RESET ROLE;
\echo 'Tenant isolation checks: PASS'
