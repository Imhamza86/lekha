-- Synthetic fixtures only. Run as local postgres owner after migration.
INSERT INTO app.users (id, email) VALUES
  ('10000000-0000-4000-8000-000000000001', 'owner-a@example.test'),
  ('20000000-0000-4000-8000-000000000002', 'owner-b@example.test')
ON CONFLICT (id) DO NOTHING;
INSERT INTO app.businesses (id, name) VALUES
  ('a0000000-0000-4000-8000-000000000001', 'Synthetic Shop A'),
  ('b0000000-0000-4000-8000-000000000002', 'Synthetic Shop B')
ON CONFLICT (id) DO NOTHING;
INSERT INTO app.business_memberships (business_id, user_id, role, status) VALUES
  ('a0000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001', 'owner', 'active'),
  ('b0000000-0000-4000-8000-000000000002', '20000000-0000-4000-8000-000000000002', 'owner', 'active')
ON CONFLICT (business_id, user_id) DO NOTHING;
INSERT INTO app.customers (id, business_id, name) VALUES
  ('a1000000-0000-4000-8000-000000000001', 'a0000000-0000-4000-8000-000000000001', 'Synthetic Customer A'),
  ('b2000000-0000-4000-8000-000000000002', 'b0000000-0000-4000-8000-000000000002', 'Synthetic Customer B')
ON CONFLICT (id) DO NOTHING;
