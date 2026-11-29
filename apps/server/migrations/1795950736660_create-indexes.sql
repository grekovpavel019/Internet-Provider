-- Up Migration

CREATE INDEX idx_contract_client_id
    ON provider.contract(client_id);

CREATE INDEX idx_contract_tariff_id
    ON provider.contract(tariff_id);

CREATE INDEX idx_connection_contract_id
    ON provider.connection(contract_id);

CREATE INDEX idx_payment_contract_id 
    ON provider.payment(contract_id);

CREATE INDEX idx_support_request_client_id 
    ON provider.support_request(client_id);

CREATE INDEX idx_payment_payment_date
    ON provider.payment(payment_date);

-- Down Migration

DROP INDEX provider.idx_contract_client_id;

DROP INDEX provider.idx_contract_tariff_id;

DROP INDEX provider.idx_connection_contract_id;

DROP INDEX provider.idx_payment_contract_id;

DROP INDEX provider.idx_support_request_client_id;

DROP INDEX provider.idx_payment_payment_date;