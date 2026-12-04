import type { Tariff, Role } from "@packages/contracts";
import { withRoleTransaction } from "../../db/withRoleTransaction.js";

type TariffRow = Omit<Tariff, "monthly_fee"> & {
    monthly_fee: string;
};

export async function getTariffs(role: Role): Promise<Tariff[]> {
    const result = await withRoleTransaction(role, (client) => {
        return client.query<TariffRow>(`
            SELECT *
            FROM provider.tariff
            ORDER BY id ASC;
        `);
    });

    return result.rows.map(tariff => ({
        ...tariff,
        monthly_fee: Number(tariff.monthly_fee)
    }));
}