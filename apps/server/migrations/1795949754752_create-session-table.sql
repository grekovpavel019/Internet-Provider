-- Up Migration

CREATE TABLE auth.session (
    sid VARCHAR PRIMARY KEY,

    sess JSON NOT NULL,

    expire TIMESTAMP(6) NOT NULL
);

CREATE INDEX idx_session_expire ON auth.session(expire);

-- Down Migration

DROP TABLE auth.session;