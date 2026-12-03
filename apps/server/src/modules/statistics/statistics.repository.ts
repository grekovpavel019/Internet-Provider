import type { Statistics } from "@packages/contracts";
import type { Role } from "@packages/contracts";
import { withRoleTransaction } from "../../db/withRoleTransaction.js";

type StatisticsRow = Record<keyof Statistics, string>

export async function getStatistics(role: Role): Promise<Statistics> {
    const result = await withRoleTransaction(role, (client) => {
        return client.query<StatisticsRow>(`
            SELECT * FROM provider.v_statistics;
        `);
    });

    const row = result.rows[0]!;

    return {
        clients_count: Number(row.clients_count),
        payments_count: Number(row.payments_count),
        open_requests_count: Number(row.open_requests_count),
        active_contracts_count: Number(row.active_contracts_count),
        total_payments: Number(row.total_payments),
        monthly_payments: Number(row.monthly_payments)
    }
}