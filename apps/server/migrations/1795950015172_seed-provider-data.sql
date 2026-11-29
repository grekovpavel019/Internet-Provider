-- Up Migration

-- 1. Клиенты (40 записей)

INSERT INTO provider.client (full_name, phone, email, address)
SELECT
    surnames[(i - 1) % 10 + 1] || ' ' ||
    names[(i - 1) / 10 + 1],
    '+7900' || lpad(i::TEXT, 7, '0'),
    'client' || i || '@example.com',
    'ул. ' || streets[(i - 1) % 10 + 1] ||
    ', д. ' || (i + 5) ||
    ', кв. ' || (i * 2)
FROM generate_series(1, 40) AS g(i)
CROSS JOIN (
    SELECT
        ARRAY[
            'Иванов', 'Петров', 'Сидоров', 'Смирнов',
            'Кузнецов', 'Попов', 'Васильев', 'Соколов',
            'Михайлов', 'Новиков'
        ] AS surnames,
        ARRAY[
            'Александр', 'Дмитрий', 'Максим', 'Андрей'
        ] AS names,
        ARRAY[
            'Ленина', 'Советская', 'Молодёжная',
            'Центральная', 'Садовая', 'Лесная',
            'Школьная', 'Мира', 'Пушкина', 'Гагарина'
        ] AS streets
) AS data;


-- 2. Тарифы (30 записей)

INSERT INTO provider.tariff
    (name, monthly_fee, speed, description)
SELECT
    tariff_name || ' ' || speed_value,
    base_price + speed_value * 0.8,
    speed_value,
    'Домашний интернет со скоростью до ' ||
    speed_value || ' Мбит/с. ' || tariff_description
FROM (
    VALUES
        ('Базовый', 200, 'Для повседневных задач.'),
        ('Комфорт', 300, 'Для работы и учёбы.'),
        ('Семейный', 400, 'Для всей семьи.'),
        ('Игровой', 500, 'Для любителей онлайн-игр.'),
        ('Премиум', 600, 'Расширенный тариф.'),
        ('Максимум', 700, 'Для активных пользователей.')
) AS tariffs(tariff_name, base_price, tariff_description)
CROSS JOIN (
    VALUES (100), (200), (300), (500), (1000)
) AS speeds(speed_value);


-- 3. Дополнительные услуги (10 записей)

INSERT INTO provider.service (name, price, description)
VALUES
    ('Статический IP', 150, 'Постоянный внешний IP-адрес'),
    ('Аренда роутера', 200, 'Аренда Wi-Fi роутера'),
    ('Цифровое телевидение', 300, 'Пакет телеканалов'),
    ('Антивирус', 100, 'Защита пользовательских устройств'),
    ('Родительский контроль', 100, 'Фильтрация интернет-контента'),
    ('Приоритетная поддержка', 250, 'Ускоренная обработка обращений'),
    ('Настройка роутера', 500, 'Настройка сетевого оборудования'),
    ('Дополнительная точка Wi-Fi', 200, 'Расширение зоны покрытия'),
    ('Облачное хранилище', 150, 'Хранение пользовательских файлов'),
    ('Временная блокировка', 50, 'Приостановка обслуживания');


-- 4. Типы подключения (4 записи)

INSERT INTO provider.connection_type (name)
VALUES
    ('Ethernet'),
    ('FTTH'),
    ('ADSL'),
    ('GPON');


-- 5. Способы оплаты (5 записей)

INSERT INTO provider.payment_method (name)
VALUES
    ('Банковская карта'),
    ('Наличные'),
    ('СБП'),
    ('Банковский перевод'),
    ('Электронный кошелёк');


-- 6. Договоры (40 записей)

WITH clients AS (
    SELECT id, row_number() OVER (ORDER BY id) AS rn
    FROM provider.client
),
tariffs AS (
    SELECT id, row_number() OVER (ORDER BY id) AS rn
    FROM provider.tariff
)
INSERT INTO provider.contract (
    contract_information,
    start_date,
    client_id,
    tariff_id
)
SELECT
    'Договор №' || lpad(c.rn::TEXT, 6, '0') ||
    ' на предоставление услуг доступа в интернет',
    CURRENT_DATE - (c.rn::INTEGER * 7),
    c.id,
    t.id
FROM clients c
JOIN tariffs t ON t.rn = (c.rn - 1) % 30 + 1;


-- 7. Подключения (40 записей)

WITH contracts AS (
    SELECT
        id,
        start_date,
        row_number() OVER (ORDER BY id) AS rn
    FROM provider.contract
),
types AS (
    SELECT id, row_number() OVER (ORDER BY id) AS rn
    FROM provider.connection_type
)
INSERT INTO provider.connection (
    contract_id,
    connection_type_id,
    connection_date,
    status
)
SELECT
    c.id,
    t.id,
    c.start_date + 1,
    CASE
        WHEN c.rn % 13 = 0 THEN 'disconnected'
        WHEN c.rn % 9 = 0 THEN 'suspended'
        WHEN c.rn % 7 = 0 THEN 'pending'
        ELSE 'active'
    END
FROM contracts c
JOIN types t ON t.rn = (c.rn - 1) % 4 + 1;


-- 8. Платежи (100 записей)

WITH contracts AS (
    SELECT
        c.id,
        c.start_date,
        t.monthly_fee,
        row_number() OVER (ORDER BY c.id) AS rn
    FROM provider.contract c
    JOIN provider.tariff t ON t.id = c.tariff_id
),
methods AS (
    SELECT id, row_number() OVER (ORDER BY id) AS rn
    FROM provider.payment_method
)
INSERT INTO provider.payment (
    contract_id,
    payment_method_id,
    amount,
    payment_date
)
SELECT
    c.id,
    m.id,
    c.monthly_fee,
    LEAST(
        c.start_date::TIMESTAMPTZ +
        ((i - 1) / 40) * INTERVAL '1 month',
        CURRENT_TIMESTAMP
    )
FROM generate_series(1, 100) AS g(i)
JOIN contracts c ON c.rn = (i - 1) % 40 + 1
JOIN methods m ON m.rn = (i - 1) % 5 + 1;


-- 9. Обращения в поддержку (30 записей)

WITH clients AS (
    SELECT id, row_number() OVER (ORDER BY id) AS rn
    FROM provider.client
),
requests AS (
    SELECT
        c.id AS client_id,

        (ARRAY[
            'Низкая скорость интернета',
            'Отсутствует подключение',
            'Настройка роутера',
            'Вопрос по оплате',
            'Смена тарифного плана',
            'Нестабильное соединение'
        ])[(c.rn - 1) % 6 + 1] AS subject,

        (ARRAY[
            'Скорость интернета ниже заявленной в тарифе.',
            'Не удаётся подключиться к сети интернет.',
            'Необходима помощь в настройке оборудования.',
            'Требуется уточнить информацию о платеже.',
            'Клиент хочет изменить текущий тариф.',
            'Периодически пропадает соединение с сетью.'
        ])[(c.rn - 1) % 6 + 1] AS description,

        CURRENT_TIMESTAMP -
            (c.rn * INTERVAL '2 days') AS created_at,

        CASE c.rn % 4
            WHEN 0 THEN 'open'
            WHEN 1 THEN 'in_progress'
            WHEN 2 THEN 'resolved'
            ELSE 'closed'
        END AS status

    FROM clients c
    WHERE c.rn <= 30
)
INSERT INTO provider.support_request (
    client_id,
    subject,
    description,
    created_at,
    status,
    resolved_at
)
SELECT
    client_id,
    subject,
    description,
    created_at,
    status,
    CASE
        WHEN status IN ('resolved', 'closed')
            THEN created_at + INTERVAL '1 day'
        ELSE NULL
    END
FROM requests;


-- 10. Услуги по договорам (50 записей)

WITH contracts AS (
    SELECT
        id,
        start_date,
        row_number() OVER (ORDER BY id) AS rn
    FROM provider.contract
),
services AS (
    SELECT id, row_number() OVER (ORDER BY id) AS rn
    FROM provider.service
)
INSERT INTO provider.contract_service (
    contract_id,
    service_id,
    connected_at
)
SELECT
    c.id,
    s.id,
    c.start_date + INTERVAL '1 day'
FROM generate_series(1, 50) AS g(i)
JOIN contracts c ON c.rn = (i - 1) % 40 + 1
JOIN services s ON s.rn =
    ((i - 1) + (i - 1) / 40) % 10 + 1;


-- Down Migration

TRUNCATE TABLE
    provider.contract_service,
    provider.support_request,
    provider.payment,
    provider.connection,
    provider.contract,
    provider.payment_method,
    provider.connection_type,
    provider.service,
    provider.tariff,
    provider.client
RESTART IDENTITY;