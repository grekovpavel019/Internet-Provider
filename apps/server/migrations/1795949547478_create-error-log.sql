-- Up Migration

CREATE TABLE errors.error_log (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    message TEXT NOT NULL
        CHECK (char_length(trim(message)) > 0),

    details TEXT
);

-- Down Migration

DROP TABLE errors.error_log;