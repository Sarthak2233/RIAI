-- Intended to add order currency on a live orders table with existing rows.
ALTER TABLE orders
  ADD COLUMN currency TEXT NOT NULL;
