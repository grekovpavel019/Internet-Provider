import type {
    Contract,
    CreateContractRequest,
    Role
} from "@packages/contracts";

import { withRoleTransaction } from "../../db/withRoleTransaction.js";

export async function getContracts(role: Role): Promise<Contract[]> {
    const result = await withRoleTransaction(role, (client) => {
        return client.query<Contract>(`
            SELECT
                ct.id,
                ct.start_date::text AS start_date,
                ct.contract_information,
                t.name AS tariff_name,
                cl.full_name
            FROM provider.contract AS ct
            JOIN provider.client AS cl ON cl.id = ct.client_id
            JOIN provider.tariff AS t ON t.id = ct.tariff_id
            ORDER BY ct.id ASC;
        `);
    });

    return result.rows;
}

export async function createContract(
    role: Role,
    data: CreateContractRequest
): Promise<void> {
    await withRoleTransaction(role, async (client) => {
        await client.query(`
            CALL provider.create_contract($1, $2, $3, $4);
        `, [
            data.contract_information,
            data.start_date,
            data.client_id,
            data.tariff_id
        ]);
    });
}