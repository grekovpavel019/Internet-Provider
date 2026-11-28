-- Up Migration

CREATE SCHEMA provider;
CREATE SCHEMA auth;
CREATE SCHEMA logging;

-- Down Migration

DROP SCHEMA provider;
DROP SCHEMA auth;
DROP SCHEMA logging;