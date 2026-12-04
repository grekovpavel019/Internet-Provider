import type { Contract } from "@packages/contracts";
import type { Column } from "@shared/components/DataTable/model/config";

export const columns = [
    { key: "id", title: "Номер договора" },
    { key: "full_name", title: "Клиент" },
    { key: "tariff_name", title: "Тариф" },
    { key: "start_date", title: "Дата заключения" },
    { key: "contract_information", title: "Информация о договоре" }
] satisfies Column<Contract>[];