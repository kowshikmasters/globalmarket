-- Extensions
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_en      TEXT NOT NULL,
  name_es      TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_es TEXT NOT NULL,
  price_usd    NUMERIC(10,2) NOT NULL,
  category     TEXT NOT NULL,
  image_url    TEXT,
  created_at   TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_name_en_trgm ON products USING GIN (name_en gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_products_name_es_trgm ON products USING GIN (name_es gin_trgm_ops);

-- Feature flags table
CREATE TABLE IF NOT EXISTS feature_flags (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  flag_key   TEXT UNIQUE NOT NULL,
  enabled    BOOLEAN DEFAULT false,
  variants   JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Flag assignments table
CREATE TABLE IF NOT EXISTS flag_assignments (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  flag_key    TEXT NOT NULL,
  session_id  TEXT NOT NULL,
  variant     TEXT NOT NULL,
  assigned_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (flag_key, session_id)
);

CREATE INDEX IF NOT EXISTS idx_flag_assignments ON flag_assignments(flag_key, session_id);
