-- Karwińska Olimpiada (KKOL) - Database Schema
-- Idempotent: safe to run multiple times on an existing database.

-- TODO: Replace with 1:1 schema dump from prod base. For now it is a guess based on types/db.ts which was based on original schema lol.

CREATE TABLE IF NOT EXISTS players (
    id TEXT PRIMARY KEY,
    displayed_name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    email TEXT,
    role TEXT DEFAULT 'user',
    last_login TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    last_pfp_change TIMESTAMPTZ,
    last_name_change TIMESTAMPTZ,
    pfp_base64 TEXT
);

CREATE TABLE IF NOT EXISTS tournaments (
    id TEXT PRIMARY KEY,
    displayed_name TEXT NOT NULL,
    page_exists BOOLEAN NOT NULL DEFAULT FALSE,
    page_url TEXT,
    finished BOOLEAN NOT NULL DEFAULT FALSE,
    start_date DATE,
    end_date DATE,
    displayed_date TEXT,
    tier TEXT
);

CREATE TABLE IF NOT EXISTS events (
    id SERIAL PRIMARY KEY,
    tournament_id TEXT REFERENCES tournaments(id) ON DELETE CASCADE,
    creator_id TEXT REFERENCES players(id) ON DELETE SET NULL,
    event_date TIMESTAMPTZ NOT NULL,
    end_date TIMESTAMPTZ,
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    is_major BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS event_results (
    id SERIAL PRIMARY KEY,
    event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    points NUMERIC(10, 2),
    position INTEGER,
    UNIQUE (event_id, player_id)
);

CREATE TABLE IF NOT EXISTS results (
    tournament_id TEXT NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    attended BOOLEAN DEFAULT TRUE,
    finished BOOLEAN DEFAULT FALSE,
    position INTEGER,
    total_points NUMERIC(10, 2) DEFAULT 0,
    PRIMARY KEY (tournament_id, player_id)
);

CREATE TABLE IF NOT EXISTS tournament_organizers (
    tournament_id TEXT NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    role TEXT NOT NULL DEFAULT 'manager',
    PRIMARY KEY (tournament_id, player_id)
);

CREATE TABLE IF NOT EXISTS gd_levels (
    id SERIAL PRIMARY KEY,
    tournament_id TEXT REFERENCES tournaments(id) ON DELETE SET NULL,
    name TEXT,
    difficulty TEXT,
    finished BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS gd_scores (
    level_id INTEGER NOT NULL REFERENCES gd_levels(id) ON DELETE CASCADE,
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    position INTEGER,
    score INTEGER,
    PRIMARY KEY (level_id, player_id)
);

CREATE TABLE IF NOT EXISTS polls (
    id TEXT PRIMARY KEY,
    tournament_id TEXT NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    create_default_options BOOLEAN NOT NULL DEFAULT FALSE,
    rights_level INTEGER NOT NULL DEFAULT 1,
    start_date TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    end_date TIMESTAMPTZ DEFAULT (CURRENT_TIMESTAMP + INTERVAL '14 days'),
    creator_id TEXT REFERENCES players(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS questions (
    id TEXT PRIMARY KEY,
    poll_id TEXT NOT NULL REFERENCES polls(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    multiple_choice BOOLEAN NOT NULL DEFAULT FALSE,
    creator_id TEXT REFERENCES players(id) ON DELETE SET NULL,
    added_on TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    sort_order INTEGER NOT NULL DEFAULT 0,
    page_url TEXT
);

CREATE TABLE IF NOT EXISTS options (
    id SERIAL PRIMARY KEY,
    question_id TEXT NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    UNIQUE (question_id, name)
);

CREATE TABLE IF NOT EXISTS poll_default_options (
    id SERIAL PRIMARY KEY,
    poll_id TEXT NOT NULL REFERENCES polls(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    UNIQUE (poll_id, name)
);

CREATE TABLE IF NOT EXISTS poll_labels (
    id SERIAL PRIMARY KEY,
    poll_id TEXT NOT NULL REFERENCES polls(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    hex TEXT NOT NULL,
    description TEXT,
    UNIQUE (poll_id, name)
);

CREATE TABLE IF NOT EXISTS questions_poll_labels (
    question_id TEXT NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    label_id INTEGER NOT NULL REFERENCES poll_labels(id) ON DELETE CASCADE,
    poll_id TEXT NOT NULL REFERENCES polls(id) ON DELETE CASCADE,
    PRIMARY KEY (question_id, label_id)
);

CREATE TABLE IF NOT EXISTS checked_answers (
    id SERIAL PRIMARY KEY,
    option_id INTEGER NOT NULL REFERENCES options(id) ON DELETE CASCADE,
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    UNIQUE (option_id, player_id)
);

CREATE TABLE IF NOT EXISTS availability_defaults (
    id TEXT PRIMARY KEY,
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    day_of_week INTEGER NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    status TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS availability_overrides (
    id TEXT PRIMARY KEY,
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    specific_date DATE NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    status TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    token_hash TEXT NOT NULL UNIQUE,
    ip_address TEXT,
    user_agent TEXT,
    device_info TEXT,
    app_id TEXT DEFAULT 'kkol_main',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    last_active_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS trivia (
    id SERIAL PRIMARY KEY,
    content TEXT NOT NULL,
    is_used BOOLEAN NOT NULL DEFAULT FALSE,
    used_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    created_by TEXT
);
