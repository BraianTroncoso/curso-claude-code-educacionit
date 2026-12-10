-- =============================================================
-- schema.sql — EducacionIT Claude Academy content database
-- SQLite schema consolidated from the former Supabase/Postgres setup.
-- Source of truth: edit this file directly, no migration ceremony.
-- Regenerate the .db with: node scripts/build-sqlite-db.mjs
-- =============================================================
-- =====================================================================
-- 1. CV — STATIC CONFIG (meta, about, techStack, consulting static data)
-- =====================================================================

-- cv_meta — single-row
CREATE TABLE IF NOT EXISTS cv_meta (
  id               INT  PRIMARY KEY DEFAULT 1,
  name             TEXT NOT NULL,
  title_es         TEXT NOT NULL,
  title_en         TEXT NOT NULL,
  email            TEXT NOT NULL,
  phone            TEXT,
  location         TEXT,
  linkedin         TEXT,
  github           TEXT,
  twitter          TEXT,
  ga4_id           TEXT
);

-- cv_about — single-row
CREATE TABLE IF NOT EXISTS cv_about (
  id               INT  PRIMARY KEY DEFAULT 1,
  title_es         TEXT NOT NULL,
  title_en         TEXT NOT NULL,
  text_es          TEXT NOT NULL,
  text_en          TEXT NOT NULL
);

-- cv_tech_stack_categories
CREATE TABLE IF NOT EXISTS cv_tech_stack_categories (
  id               INTEGER PRIMARY KEY,
  name             TEXT   NOT NULL UNIQUE,
  sort_order       INT    NOT NULL DEFAULT 0
);

-- cv_tech_stack_items
CREATE TABLE IF NOT EXISTS cv_tech_stack_items (
  id               INTEGER PRIMARY KEY,
  category_id      INT    NOT NULL,
  item             TEXT   NOT NULL,
  sort_order       INT    NOT NULL DEFAULT 0,
  CONSTRAINT fk_ts_cat FOREIGN KEY (category_id)
    REFERENCES cv_tech_stack_categories (id) ON DELETE CASCADE
);

-- cv_consulting_meta — single-row
CREATE TABLE IF NOT EXISTS cv_consulting_meta (
  id               INT  PRIMARY KEY DEFAULT 1,
  headline_es      TEXT NOT NULL,
  headline_en      TEXT NOT NULL,
  subheadline_es   TEXT NOT NULL,
  subheadline_en   TEXT NOT NULL

);

-- cv_consulting_stats
CREATE TABLE IF NOT EXISTS cv_consulting_stats (
  id               INTEGER PRIMARY KEY,
  value            TEXT NOT NULL,
  label_es         TEXT NOT NULL,
  label_en         TEXT NOT NULL,
  sort_order       INT  NOT NULL DEFAULT 0
);

-- cv_consulting_process_steps
CREATE TABLE IF NOT EXISTS cv_consulting_process_steps (
  id               INTEGER PRIMARY KEY,
  number           TEXT NOT NULL,
  title_es         TEXT NOT NULL,
  title_en         TEXT NOT NULL,
  description_es   TEXT NOT NULL,
  description_en   TEXT NOT NULL,
  sort_order       INT  NOT NULL DEFAULT 0
);

-- =====================================================================
-- 2. BLOG POSTS INDEX
-- =====================================================================

-- blog_posts
CREATE TABLE IF NOT EXISTS blog_posts (
  id               INTEGER PRIMARY KEY,
  slug             TEXT   UNIQUE NOT NULL,
  file             TEXT,
  title_es         TEXT   NOT NULL,
  title_en         TEXT   NOT NULL,
  excerpt_es       TEXT,
  excerpt_en       TEXT,
  date             TEXT   NOT NULL,
  category         TEXT,
  featured         INTEGER   NOT NULL DEFAULT FALSE,
  read_time        TEXT,
  author           TEXT,
  sort_order       INT    NOT NULL DEFAULT 0
);

-- blog_post_tags
CREATE TABLE IF NOT EXISTS blog_post_tags (
  id               INTEGER PRIMARY KEY,
  post_id          INT    NOT NULL,
  tag              TEXT   NOT NULL,
  CONSTRAINT fk_bp_post FOREIGN KEY (post_id)
    REFERENCES blog_posts (id) ON DELETE CASCADE
);

-- blog_categories
CREATE TABLE IF NOT EXISTS blog_categories (
  id               INTEGER PRIMARY KEY,
  name             TEXT   NOT NULL UNIQUE,
  sort_order       INT    NOT NULL DEFAULT 0
);

-- =====================================================================
-- 3. VIDEOS
-- =====================================================================

-- videos
CREATE TABLE IF NOT EXISTS videos (
  id               TEXT   PRIMARY KEY,
  youtube_id       TEXT   NOT NULL,
  title_es         TEXT   NOT NULL,
  title_en         TEXT   NOT NULL,
  description_es   TEXT,
  description_en   TEXT,
  category         TEXT,
  duration         TEXT,
  date             TEXT,
  channel          TEXT,
  featured         INTEGER   NOT NULL DEFAULT FALSE,
  sort_order       INT    NOT NULL DEFAULT 0
);

-- video_tags
CREATE TABLE IF NOT EXISTS video_tags (
  id               INTEGER PRIMARY KEY,
  video_id         TEXT   NOT NULL,
  tag              TEXT   NOT NULL,
  CONSTRAINT fk_vt_video FOREIGN KEY (video_id)
    REFERENCES videos (id) ON DELETE CASCADE
);

-- video_playlists
CREATE TABLE IF NOT EXISTS video_playlists (
  id               TEXT   PRIMARY KEY,
  name             TEXT   NOT NULL,
  description      TEXT,
  thumbnail        TEXT,
  video_count      INT    NOT NULL DEFAULT 0
);

-- =====================================================================
-- 4. TAX CALCULATOR (AFIP params, scale, scenarios)
-- =====================================================================

-- tax_calculator_params — single-row, update each period
CREATE TABLE IF NOT EXISTS tax_calculator_params (
  id                    INT     PRIMARY KEY DEFAULT 1,
  period                TEXT    NOT NULL,            -- 'Ene-Jun 2026'
  gni                   REAL NOT NULL,
  deduccion_especial    REAL NOT NULL,
  conyuge               REAL NOT NULL,
  hijo                  REAL NOT NULL,
  hijo_incapacitado     REAL NOT NULL,
  aportes_pct           REAL NOT NULL,
  aportes_base_min      REAL NOT NULL,
  aportes_base_max      REAL NOT NULL,
  alquiler_pct          REAL NOT NULL,
  alquiler_tope         REAL NOT NULL,
  hipotecario_tope      REAL NOT NULL,
  medicos_pct           REAL NOT NULL,
  gn_tope_pct           REAL NOT NULL,
  educacion_tope        REAL NOT NULL,
  seguro_vida_tope      REAL NOT NULL,
  sepelio_tope          REAL NOT NULL,
  updated_at            TEXT NOT NULL DEFAULT (datetime('now'))
);

-- tax_scale_brackets — Art. 94 LIG brackets
CREATE TABLE IF NOT EXISTS tax_scale_brackets (
  id               INTEGER  PRIMARY KEY,
  params_id        INT     NOT NULL DEFAULT 1,
  bracket_order    INT     NOT NULL,
  limit_amount     REAL NOT NULL,
  fixed_amount     REAL NOT NULL,
  pct              REAL NOT NULL,
  CONSTRAINT fk_tsb_params FOREIGN KEY (params_id)
    REFERENCES tax_calculator_params (id) ON DELETE CASCADE
);

-- tax_scenarios
CREATE TABLE IF NOT EXISTS tax_scenarios (
  id                 INTEGER  PRIMARY KEY,
  label_es           TEXT    NOT NULL,
  label_en           TEXT    NOT NULL,
  salary_label_es    TEXT,
  salary_label_en    TEXT,
  gross_salary       REAL NOT NULL,
  conyuge            INTEGER    NOT NULL DEFAULT FALSE,
  hijos              INT     NOT NULL DEFAULT 0,
  hijos_incap        INT     NOT NULL DEFAULT 0,
  alquiler           REAL NOT NULL DEFAULT 0,
  alquiler_anual     INTEGER    NOT NULL DEFAULT TRUE,
  extra_income       REAL NOT NULL DEFAULT 0,
  include_sac        INTEGER    NOT NULL DEFAULT TRUE,
  color_class        TEXT,
  sort_order         INT     NOT NULL DEFAULT 0
);

-- tax_tabs
CREATE TABLE IF NOT EXISTS tax_tabs (
  id               INTEGER  PRIMARY KEY,
  tab_id           TEXT    NOT NULL UNIQUE,
  label_es         TEXT    NOT NULL,
  label_en         TEXT    NOT NULL,
  title_es         TEXT    NOT NULL,
  title_en         TEXT    NOT NULL,
  content_es       TEXT    NOT NULL,
  content_en       TEXT    NOT NULL,
  formula_es       TEXT,
  formula_en       TEXT,
  sort_order       INT     NOT NULL DEFAULT 0
);

-- plazo_fijo_rates — historical plazo fijo rates %
CREATE TABLE IF NOT EXISTS plazo_fijo_rates (
  id               INTEGER  PRIMARY KEY,
  period           TEXT    NOT NULL UNIQUE,  -- '2024-01'
  monthly_rate     REAL NOT NULL
);

-- =====================================================================
-- 5. AI MODELS PRICING (Token Calculator)
-- =====================================================================

-- ai_models
CREATE TABLE IF NOT EXISTS ai_models (
  id               INTEGER  PRIMARY KEY,
  name             TEXT    NOT NULL,
  provider         TEXT    NOT NULL,
  input_per_1m     REAL NOT NULL,  -- USD per 1M tokens
  output_per_1m    REAL NOT NULL,
  color_class      TEXT,
  sort_order       INT     NOT NULL DEFAULT 0,
  is_frontier      INTEGER NOT NULL DEFAULT 0,
  pricing_verified_at TEXT
);

-- =====================================================================
-- 6. NEIL SITE
-- =====================================================================

-- neil_config — TEXT blobs for complex/rarely-queried sections
CREATE TABLE IF NOT EXISTS neil_config (
  id               INT  PRIMARY KEY DEFAULT 1,
  meta             TEXT NOT NULL DEFAULT '{}',
  brand            TEXT NOT NULL DEFAULT '{}',
  hero             TEXT NOT NULL DEFAULT '{}',
  flags            TEXT NOT NULL DEFAULT '{}',
  pre_cooling      TEXT NOT NULL DEFAULT '{}',
  europe           TEXT NOT NULL DEFAULT '{}',
  contact          TEXT NOT NULL DEFAULT '{}',
  footer           TEXT NOT NULL DEFAULT '{}',
  automations      TEXT NOT NULL DEFAULT '{}',
  sales_proposal   TEXT NOT NULL DEFAULT '{}'
);

-- neil_product_categories
CREATE TABLE IF NOT EXISTS neil_product_categories (
  id               TEXT   PRIMARY KEY,   -- 'climatizadores', 'calderas', ...
  sort_order       INT    NOT NULL DEFAULT 0
);

-- neil_product_models
CREATE TABLE IF NOT EXISTS neil_product_models (
  id               INTEGER PRIMARY KEY,
  category_id      TEXT   NOT NULL,
  name             TEXT   NOT NULL,
  description      TEXT,
  image            TEXT,
  features         TEXT  NOT NULL DEFAULT '[]',
  sort_order       INT    NOT NULL DEFAULT 0,
  CONSTRAINT fk_npm_cat FOREIGN KEY (category_id)
    REFERENCES neil_product_categories (id) ON DELETE CASCADE
);

-- neil_translations — full i18n — 6 langs × 114 keys = 684 rows
CREATE TABLE IF NOT EXISTS neil_translations (
  id               INTEGER PRIMARY KEY,
  lang             TEXT   NOT NULL,   -- 'es','en','pt','de','fr','it'
  key              TEXT   NOT NULL,   -- 'nav.home', 'hero.title', ...
  value            TEXT   NOT NULL,
  UNIQUE (lang, key)
);

-- =====================================================================
-- 7. EL PORTUGUÉS SITE
-- =====================================================================

-- ep_config — TEXT blobs
CREATE TABLE IF NOT EXISTS ep_config (
  id               INT  PRIMARY KEY DEFAULT 1,
  meta             TEXT NOT NULL DEFAULT '{}',
  brand            TEXT NOT NULL DEFAULT '{}',
  hero             TEXT NOT NULL DEFAULT '{}',
  about            TEXT NOT NULL DEFAULT '{}',
  services         TEXT NOT NULL DEFAULT '{}',
  quality          TEXT NOT NULL DEFAULT '{}',
  values_section   TEXT NOT NULL DEFAULT '{}',
  contact          TEXT NOT NULL DEFAULT '{}',
  footer           TEXT NOT NULL DEFAULT '{}',
  automations      TEXT NOT NULL DEFAULT '{}',
  sales_proposal   TEXT NOT NULL DEFAULT '{}'
);

-- ep_history_timeline
CREATE TABLE IF NOT EXISTS ep_history_timeline (
  id               INTEGER PRIMARY KEY,
  year             TEXT   NOT NULL,
  event_es         TEXT,
  event_en         TEXT,
  title_es         TEXT,
  title_en         TEXT,
  description_es   TEXT,
  description_en   TEXT,
  sort_order       INT    NOT NULL DEFAULT 0
);

-- ep_history_gallery
CREATE TABLE IF NOT EXISTS ep_history_gallery (
  id               INTEGER PRIMARY KEY,
  image_url        TEXT   NOT NULL,
  sort_order       INT    NOT NULL DEFAULT 0
);


-- =====================================================================
-- 8. PORTFOLIO PROJECTS (cv)
-- =====================================================================

-- ---------------------------------------------------------------------------
-- 2. PROJECTS
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS projects (
  id             INT PRIMARY KEY,
  title_es       TEXT NOT NULL,
  title_en       TEXT NOT NULL,
  description_es TEXT NOT NULL,
  description_en TEXT NOT NULL,
  link           TEXT NOT NULL DEFAULT '',
  sort_order     INT  NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS project_tags (
  id         INTEGER PRIMARY KEY,
  project_id INT  NOT NULL,
  tag        TEXT NOT NULL,
  CONSTRAINT fk_project_tags FOREIGN KEY (project_id)
    REFERENCES projects (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_project_tags_proj ON project_tags (project_id);

-- =====================================================================
-- 9. CONSULTING PACKS & CASE STUDIES (cv)
-- =====================================================================

-- ---------------------------------------------------------------------------
-- 5. CONSULTING PACKS
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS consulting_packs (
  id             TEXT PRIMARY KEY,
  name_es        TEXT    NOT NULL,
  name_en        TEXT    NOT NULL,
  subtitle_es    TEXT    NOT NULL,
  subtitle_en    TEXT    NOT NULL,
  description_es TEXT    NOT NULL,
  description_en TEXT    NOT NULL,
  price_es       TEXT    NOT NULL,
  price_en       TEXT    NOT NULL,
  highlighted    INTEGER NOT NULL DEFAULT FALSE,
  badge_es       TEXT,
  badge_en       TEXT,
  sort_order     INT     NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS consulting_pack_features (
  id         INTEGER PRIMARY KEY,
  pack_id    TEXT NOT NULL,
  text_es    TEXT NOT NULL,
  text_en    TEXT NOT NULL,
  sort_order INT  NOT NULL DEFAULT 0,
  CONSTRAINT fk_pack_features FOREIGN KEY (pack_id)
    REFERENCES consulting_packs (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_pack_features_pack ON consulting_pack_features (pack_id);

CREATE TABLE IF NOT EXISTS consulting_pack_automations (
  id         INTEGER PRIMARY KEY,
  pack_id    TEXT NOT NULL,
  text_es    TEXT NOT NULL,
  text_en    TEXT NOT NULL,
  sort_order INT  NOT NULL DEFAULT 0,
  CONSTRAINT fk_pack_automations FOREIGN KEY (pack_id)
    REFERENCES consulting_packs (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_pack_automations_pack ON consulting_pack_automations (pack_id);

-- ---------------------------------------------------------------------------
-- 6. CONSULTING CASE STUDIES
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS consulting_case_studies (
  id             TEXT PRIMARY KEY,
  title_es       TEXT NOT NULL,
  title_en       TEXT NOT NULL,
  description_es TEXT NOT NULL,
  description_en TEXT NOT NULL,
  result_es      TEXT NOT NULL,
  result_en      TEXT NOT NULL,
  image          TEXT NOT NULL DEFAULT '',
  sort_order     INT  NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS consulting_case_study_tags (
  id            INTEGER PRIMARY KEY,
  case_study_id TEXT NOT NULL,
  tag           TEXT NOT NULL,
  CONSTRAINT fk_case_study_tags FOREIGN KEY (case_study_id)
    REFERENCES consulting_case_studies (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_cs_tags_cs ON consulting_case_study_tags (case_study_id);

-- =====================================================================
-- INDEXES
-- =====================================================================

CREATE INDEX IF NOT EXISTS idx_cv_ts_items_cat   ON cv_tech_stack_items (category_id);
CREATE INDEX IF NOT EXISTS idx_blog_post_tags_post ON blog_post_tags (post_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_date     ON blog_posts (date DESC);
CREATE INDEX IF NOT EXISTS idx_blog_posts_cat      ON blog_posts (category);
CREATE INDEX IF NOT EXISTS idx_video_tags_vid      ON video_tags (video_id);
CREATE INDEX IF NOT EXISTS idx_tax_brackets_param  ON tax_scale_brackets (params_id);
CREATE INDEX IF NOT EXISTS idx_neil_translations   ON neil_translations (lang, key);
CREATE INDEX IF NOT EXISTS idx_neil_prod_models    ON neil_product_models (category_id);
CREATE INDEX IF NOT EXISTS idx_ep_timeline_order   ON ep_history_timeline (sort_order);

