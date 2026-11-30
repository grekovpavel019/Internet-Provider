-- Up Migration

CREATE ROLE provider_guest NOLOGIN;

CREATE ROLE provider_user NOLOGIN;

CREATE ROLE provider_admin NOLOGIN;

CREATE ROLE provider_backend LOGIN NOINHERIT;



GRANT USAGE ON SCHEMA provider
TO provider_guest, provider_user, provider_admin;

GRANT SELECT ON ALL TABLES IN SCHEMA provider
TO provider_guest, provider_user, provider_admin;



GRANT INSERT, UPDATE ON
    provider.client,
    provider.tariff,
    provider.contract
TO provider_user, provider_admin;



GRANT DELETE ON
    provider.client,
    provider.tariff,
    provider.contract
TO provider_admin;



REVOKE EXECUTE ON ALL PROCEDURES IN SCHEMA provider
FROM PUBLIC;



GRANT EXECUTE ON ALL PROCEDURES IN SCHEMA provider
TO provider_user, provider_admin;



GRANT USAGE ON SCHEMA errors
TO provider_admin;

GRANT SELECT ON errors.error_log
TO provider_admin;



GRANT provider_guest, provider_user, provider_admin 
TO provider_backend;

GRANT USAGE ON SCHEMA auth
TO provider_backend;

GRANT SELECT, INSERT, UPDATE, DELETE ON
    auth.session
TO provider_backend;

GRANT USAGE ON SCHEMA errors
TO provider_backend;

GRANT INSERT ON errors.error_log
TO provider_backend;

-- Down Migration

REVOKE INSERT ON errors.error_log
FROM provider_backend;

REVOKE USAGE ON SCHEMA errors
FROM provider_backend;

REVOKE SELECT, INSERT, UPDATE, DELETE ON
    auth.session
FROM provider_backend;

REVOKE provider_guest, provider_user, provider_admin 
FROM provider_backend;

REVOKE USAGE ON SCHEMA auth
FROM provider_backend;

REVOKE EXECUTE ON ALL PROCEDURES IN SCHEMA provider
FROM provider_user, provider_admin;

GRANT EXECUTE ON ALL PROCEDURES IN SCHEMA provider
TO PUBLIC;

REVOKE DELETE ON
    provider.client,
    provider.tariff,
    provider.contract
FROM provider_admin;

REVOKE INSERT, UPDATE ON
    provider.client,
    provider.tariff,
    provider.contract
FROM provider_user, provider_admin;

REVOKE SELECT ON ALL TABLES IN SCHEMA provider
FROM provider_guest, provider_user, provider_admin;

REVOKE USAGE ON SCHEMA provider
FROM provider_guest, provider_user, provider_admin;

REVOKE SELECT ON errors.error_log
FROM provider_admin;

REVOKE USAGE ON SCHEMA errors
FROM provider_admin;

DROP ROLE provider_backend;

DROP ROLE provider_admin;

DROP ROLE provider_user;

DROP ROLE provider_guest;