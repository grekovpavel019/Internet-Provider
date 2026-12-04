import type { ErrorLog } from "@packages/contracts";
import type { Column } from "@shared/components/DataTable/model/config";

export const columns = [
    { key: "id", title: "ID" },
    { key: "created_at", title: "Дата и время" },
    { key: "message", title: "Сообщение" },
    { key: "details", title: "Подробности" },
] satisfies Column<ErrorLog>[];