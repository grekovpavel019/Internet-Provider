-- Up Migration

CREATE VIEW provider.v_statistics AS
SELECT 
    (
        SELECT COUNT(*) 
        FROM provider.client
    ) AS clients_count,

    (
        SELECT COUNT(*) 
        FROM provider.payment
    ) AS payments_count,

    (
        SELECT COUNT(*) 
        FROM provider.support_request 
        WHERE status IN ('open', 'in_progress')
    ) AS open_requests_count,

    (
        SELECT COUNT(DISTINCT contract_id)
        FROM provider.connection
        WHERE status = 'active'
    ) AS active_contracts_count,

    (
        SELECT COALESCE(SUM(amount), 0) 
        FROM provider.payment
    ) AS total_payments,

    (
        SELECT COALESCE(SUM(amount), 0)
        FROM provider.payment
        WHERE payment_date >= date_trunc('month', CURRENT_TIMESTAMP)
        AND payment_date < date_trunc('month', CURRENT_TIMESTAMP) + INTERVAL '1 month'
    ) AS monthly_payments;

CREATE VIEW provider.v_recent_payments AS
SELECT
    id,
    contract_id,
    payment_date,
    amount
FROM provider.payment
ORDER BY payment_date DESC, id DESC 
LIMIT 6;

CREATE VIEW provider.v_active_contracts_by_tariff AS
SELECT
    c.id AS contract_id,
    t.name AS tariff_name,
    t.monthly_fee
FROM provider.contract c
JOIN provider.tariff t ON c.tariff_id = t.id
WHERE EXISTS (
    SELECT 1
    FROM provider.connection cn
    WHERE cn.contract_id = c.id
        AND cn.status = 'active'
);

-- Down Migration

DROP VIEW provider.v_active_contracts_by_tariff;

DROP VIEW provider.v_recent_payments;

DROP VIEW provider.v_statistics;

