CREATE TABLE IF NOT EXISTS tokens (
  category TEXT PRIMARY KEY CHECK (category IN ('new_case','motion')),
  token_number INTEGER NOT NULL DEFAULT 0 CHECK (token_number BETWEEN 0 AND 9999),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO tokens (category, token_number) VALUES ('new_case', 0);
INSERT OR IGNORE INTO tokens (category, token_number) VALUES ('motion', 0);
