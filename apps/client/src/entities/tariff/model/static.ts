import type { Tariff } from "@packages/contracts";
import type { Column } from "@shared/components/DataTable/model/config";

export const columns = [
    { key: "id", title: "ID" },
    { key: "name", title: "Название" },
    { key: "monthly_fee", title: "Стоимость, ₽/мес." },
    { key: "speed", title: "Скорость, Мбит/с" },
    { key: "description", title: "Описание" }
] satisfies Column<Tariff>[];