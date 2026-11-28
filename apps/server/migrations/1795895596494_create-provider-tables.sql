-- Up Migration

CREATE TABLE provider.client (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    full_name VARCHAR(100) NOT NULL
        CHECK (char_length(trim(full_name)) >= 3),

    phone VARCHAR(50) NOT NULL
        CHECK (phone ~ '^[+][1-9][0-9]{9,14}$'),

    email VARCHAR(100) NOT NULL UNIQUE
        CHECK (email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'),

    address VARCHAR(255) NOT NULL
        CHECK (char_length(trim(address)) >= 3)
);


CREATE TABLE provider.tariff (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    name VARCHAR(100) NOT NULL UNIQUE
        CHECK (char_length(trim(name)) >= 2),

    monthly_fee NUMERIC(10, 2) NOT NULL 
        CHECK (monthly_fee >= 0),

    speed INTEGER NOT NULL
        CHECK (speed > 0),

    description TEXT
);

CREATE TABLE provider.service (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    
    name VARCHAR(100) NOT NULL UNIQUE
        CHECK (char_length(trim(name)) >= 2),

    price NUMERIC(10, 2) NOT NULL
        CHECK (price >= 0),
    
    description TEXT
);

CREATE TABLE provider.connection_type (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    name VARCHAR(100) NOT NULL UNIQUE
        CHECK (char_length(trim(name)) >= 2)
);

CREATE TABLE provider.payment_method (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    name VARCHAR(100) NOT NULL UNIQUE
        CHECK (char_length(trim(name)) >= 2)
);

CREATE TABLE provider.contract (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    contract_information TEXT NOT NULL,

    start_date DATE NOT NULL DEFAULT CURRENT_DATE,

    client_id INTEGER NOT NULL REFERENCES provider.client(id) 
        ON DELETE RESTRICT,

    tariff_id INTEGER NOT NULL REFERENCES provider.tariff(id)
        ON DELETE RESTRICT
);

CREATE TABLE provider.connection (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    contract_id INTEGER NOT NULL REFERENCES provider.contract(id)
        ON DELETE RESTRICT,

    connection_type_id INTEGER NOT NULL REFERENCES provider.connection_type(id)
        ON DELETE RESTRICT,

    connection_date DATE NOT NULL DEFAULT CURRENT_DATE,

    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'active', 'suspended', 'disconnected'))
);

CREATE TABLE provider.payment (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    contract_id INTEGER NOT NULL REFERENCES provider.contract(id)
        ON DELETE RESTRICT,
    
    payment_method_id INTEGER NOT NULL REFERENCES provider.payment_method(id)
        ON DELETE RESTRICT,

    amount NUMERIC(10, 2) NOT NULL
        CHECK (amount > 0),
    
    payment_date TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE provider.support_request (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    client_id INTEGER NOT NULL REFERENCES provider.client(id) 
        ON DELETE RESTRICT,

    subject VARCHAR(150) NOT NULL
        CHECK (char_length(trim(subject)) >= 3),
    
    description TEXT NOT NULL 
        CHECK (char_length(trim(description)) >= 10),

    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    status VARCHAR(20) NOT NULL DEFAULT 'open'
        CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')),

    resolved_at TIMESTAMPTZ,

    CHECK (resolved_at >= created_at)
);

CREATE TABLE provider.contract_service (
    contract_id INTEGER NOT NULL REFERENCES provider.contract(id)
        ON DELETE CASCADE,

    service_id INTEGER NOT NULL REFERENCES provider.service(id)
        ON DELETE RESTRICT,
    
    connected_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (contract_id, service_id)
);

-- Down Migration

DROP TABLE provider.contract_service;

DROP TABLE provider.support_request;

DROP TABLE provider.payment;

DROP TABLE provider.connection;

DROP TABLE provider.contract;

DROP TABLE provider.payment_method;

DROP TABLE provider.connection_type;

DROP TABLE provider.service;

DROP TABLE provider.tariff;

DROP TABLE provider.client;
