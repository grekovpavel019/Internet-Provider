-- Up Migration

CREATE PROCEDURE provider.create_client (
    c_full_name TEXT,
    c_phone TEXT,
    c_email TEXT,
    c_address TEXT
) AS 
$$
BEGIN
    INSERT INTO provider.client (full_name, phone, email, address)
    VALUES (c_full_name, c_phone, c_email, c_address);
END;
$$ LANGUAGE plpgsql;



CREATE PROCEDURE provider.update_client (
    c_id INTEGER,
    c_full_name TEXT,
    c_phone TEXT,
    c_email TEXT,
    c_address TEXT
) AS 
$$
BEGIN
    UPDATE provider.client
    SET 
        full_name = c_full_name, 
        phone = c_phone,
        email = c_email, 
        address = c_address
    WHERE id = c_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Клиент не найден';
    END IF;
END;
$$ LANGUAGE plpgsql;



CREATE PROCEDURE provider.create_tariff (
    t_name TEXT,
    t_monthly_fee NUMERIC,
    t_speed INTEGER,
    t_description TEXT
) AS 
$$
BEGIN
    INSERT INTO provider.tariff (name, monthly_fee, speed, description)
    VALUES (t_name, t_monthly_fee, t_speed, t_description);
END;
$$ LANGUAGE plpgsql;



CREATE PROCEDURE provider.update_tariff (
    t_id INTEGER,
    t_name TEXT,
    t_monthly_fee NUMERIC,
    t_speed INTEGER,
    t_description TEXT
) AS 
$$
BEGIN
    UPDATE provider.tariff
    SET 
        name = t_name, 
        monthly_fee = t_monthly_fee,
        speed = t_speed, 
        description = t_description
    WHERE id = t_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Тариф не найден';
    END IF;
END;
$$ LANGUAGE plpgsql;



CREATE PROCEDURE provider.create_contract (
    c_contract_information TEXT,
    c_start_date DATE,
    c_client_id INTEGER,
    c_tariff_id INTEGER
) AS 
$$
BEGIN
    INSERT INTO provider.contract (contract_information, start_date, client_id, tariff_id)
    VALUES (c_contract_information, c_start_date, c_client_id, c_tariff_id);
END;
$$ LANGUAGE plpgsql;



CREATE PROCEDURE provider.update_contract (
    c_id INTEGER,
    c_contract_information TEXT,
    c_start_date DATE,
    c_client_id INTEGER,
    c_tariff_id INTEGER
) AS 
$$
BEGIN
    UPDATE provider.contract
    SET 
        contract_information = c_contract_information, 
        start_date = c_start_date,
        client_id = c_client_id, 
        tariff_id = c_tariff_id
    WHERE id = c_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Договор не найден';
    END IF;
END;
$$ LANGUAGE plpgsql;

-- Down Migration

DROP PROCEDURE provider.update_contract(INTEGER, TEXT, DATE, INTEGER, INTEGER);

DROP PROCEDURE provider.create_contract(TEXT, DATE, INTEGER, INTEGER);

DROP PROCEDURE provider.update_tariff(INTEGER, TEXT, NUMERIC, INTEGER, TEXT);

DROP PROCEDURE provider.create_tariff(TEXT, NUMERIC, INTEGER, TEXT);

DROP PROCEDURE provider.update_client(INTEGER, TEXT, TEXT, TEXT, TEXT);

DROP PROCEDURE provider.create_client(TEXT, TEXT, TEXT, TEXT);