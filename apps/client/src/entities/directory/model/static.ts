import type {
    DirectoryName,
    DirectoryRow
} from "@packages/contracts";

import type { Column } from "@shared/components/DataTable/model/config";

interface DirectoryConfig {
    title: string;
    columns: Column<DirectoryRow>[];
}

export const directories: Record<DirectoryName, DirectoryConfig> = {
    service: {
        title: "Услуги",
        columns: [
            { key: "id", title: "ID" },
            { key: "name", title: "Название" },
            { key: "price", title: "Стоимость, ₽" },
            { key: "description", title: "Описание" }
        ]
    },

    connection_type: {
        title: "Типы подключения",
        columns: [
            { key: "id", title: "ID" },
            { key: "name", title: "Название" }
        ]
    },

    payment_method: {
        title: "Способы оплаты",
        columns: [
            { key: "id", title: "ID" },
            { key: "name", title: "Название" }
        ]
    },

    connection: {
        title: "Подключения",
        columns: [
            { key: "id", title: "ID" },
            { key: "contract_id", title: "Номер договора" },
            { key: "full_name", title: "Клиент" },
            { key: "connection_type", title: "Тип подключения" },
            { key: "connection_date", title: "Дата подключения" },
            { key: "status", title: "Статус" }
        ]
    },

    payment: {
        title: "Платежи",
        columns: [
            { key: "id", title: "ID" },
            { key: "contract_id", title: "Номер договора" },
            { key: "full_name", title: "Клиент" },
            { key: "payment_method", title: "Способ оплаты" },
            { key: "amount", title: "Сумма, ₽" },
            { key: "payment_date", title: "Дата платежа" }
        ]
    },

    support_request: {
        title: "Обращения",
        columns: [
            { key: "id", title: "ID" },
            { key: "full_name", title: "Клиент" },
            { key: "subject", title: "Тема" },
            { key: "description", title: "Описание" },
            { key: "created_at", title: "Дата создания" },
            { key: "status", title: "Статус" },
            { key: "resolved_at", title: "Дата решения" }
        ]
    },

    contract_service: {
        title: "Услуги по договорам",
        columns: [
            { key: "contract_id", title: "Номер договора" },
            { key: "service_id", title: "ID услуги" },
            { key: "full_name", title: "Клиент" },
            { key: "service_name", title: "Услуга" },
            { key: "connected_at", title: "Дата подключения" }
        ]
    }
};

export const directoryOptions = (
    Object.keys(directories) as DirectoryName[]
).map(table => ({
    value: table,
    label: directories[table].title
}));