import type {
    Contract,
    CreateContractRequest,
    UpdateContractRequest,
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
                cl.full_name,
                ct.client_id,
                ct.tariff_id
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

export async function updateContract(
    role: Role,
    id: number,
    data: UpdateContractRequest
): Promise<boolean> {
    return await withRoleTransaction(role, async (client) => {
        const result = await client.query<CreateContractRequest>(`
            SELECT
                contract_information,
                start_date::text AS start_date,
                client_id,
                tariff_id
            FROM provider.contract
            WHERE id = $1
            FOR UPDATE;
        `, [id]);

        const oldData = result.rows[0];

        if (!oldData) return false;

        const newData = {
            ...oldData,
            ...data
        };

        await client.query(`
            CALL provider.update_contract($1, $2, $3, $4, $5);
        `, [
            id,
            newData.contract_information,
            newData.start_date,
            newData.client_id,
            newData.tariff_id
        ]);

        return true;
    });
}

export async function deleteContract(
    role: Role,
    id: number
): Promise<boolean> {
    return await withRoleTransaction(role, async (client) => {
        const result = await client.query(`
            DELETE FROM provider.contract
            WHERE id = $1;
        `, [id]);

        return result.rowCount === 1;
    });
}