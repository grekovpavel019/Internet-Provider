-- Up Migration

CREATE FUNCTION provider.normalize_client()
RETURNS TRIGGER
AS $$
BEGIN
    NEW.full_name := trim(NEW.full_name);
    NEW.phone := trim(NEW.phone);
    NEW.email := trim(lower(NEW.email));
    NEW.address := trim(NEW.address);
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_normalize_client
BEFORE INSERT OR UPDATE
ON provider.client
FOR EACH ROW
EXECUTE FUNCTION provider.normalize_client();



CREATE FUNCTION provider.normalize_tariff()
RETURNS TRIGGER
AS $$
BEGIN
    NEW.name := trim(NEW.name);
    NEW.description := trim(NEW.description);
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_normalize_tariff
BEFORE INSERT OR UPDATE
ON provider.tariff
FOR EACH ROW
EXECUTE FUNCTION provider.normalize_tariff();



CREATE FUNCTION provider.check_contract_date()
RETURNS TRIGGER
AS $$
BEGIN
    IF EXISTS (
        SELECT 1
        FROM provider.connection
        WHERE contract_id = NEW.id AND NEW.start_date > connection_date
    ) THEN
        RAISE EXCEPTION 'Дата договора не может быть позднее даты подключения';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_check_contract_date
BEFORE UPDATE OF start_date
ON provider.contract
FOR EACH ROW
EXECUTE FUNCTION provider.check_contract_date();

-- Down Migration

DROP TRIGGER trg_check_contract_date ON provider.contract;

DROP FUNCTION provider.check_contract_date();

DROP TRIGGER trg_normalize_tariff ON provider.tariff;

DROP FUNCTION provider.normalize_tariff();

DROP TRIGGER trg_normalize_client ON provider.client;

DROP FUNCTION provider.normalize_client();