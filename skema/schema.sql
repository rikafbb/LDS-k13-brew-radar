PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS workspace (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  currency TEXT NOT NULL CHECK(length(currency)=3)
) STRICT;
CREATE TABLE IF NOT EXISTS sale (
  workspace_id INTEGER NOT NULL REFERENCES workspace(id),
  transaction_id TEXT NOT NULL,
  day TEXT NOT NULL,
  time TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK(quantity>0),
  store TEXT NOT NULL,
  product TEXT NOT NULL,
  category TEXT NOT NULL,
  price_minor INTEGER NOT NULL CHECK(price_minor>=0),
  PRIMARY KEY (workspace_id, transaction_id)
) STRICT;
CREATE INDEX IF NOT EXISTS sales_by_day ON sale(workspace_id,day,store,product);
CREATE TABLE IF NOT EXISTS import_log (
  id INTEGER PRIMARY KEY,
  workspace_id INTEGER NOT NULL REFERENCES workspace(id),
  imported_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  source TEXT NOT NULL,
  received INTEGER NOT NULL,
  inserted INTEGER NOT NULL,
  duplicates INTEGER NOT NULL,
  status TEXT NOT NULL,
  detail TEXT NOT NULL DEFAULT '',
  evaluation TEXT
) STRICT;
CREATE TABLE IF NOT EXISTS inbox_done (
  workspace_id INTEGER NOT NULL REFERENCES workspace(id),
  digest TEXT NOT NULL,
  PRIMARY KEY (workspace_id,digest)
) STRICT;
