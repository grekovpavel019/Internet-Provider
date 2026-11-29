-- Up Migration

CREATE SCHEMA provider;
CREATE SCHEMA auth;
CREATE SCHEMA errors;

-- Down Migration

DROP SCHEMA errors;
DROP SCHEMA auth;
DROP SCHEMA provider;