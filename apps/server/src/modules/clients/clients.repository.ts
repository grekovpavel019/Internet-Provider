import type { Client, CreateClientRequest, Role, UpdateClientRequest } from "@packages/contracts";
import { withRoleTransaction } from "../../db/withRoleTransaction.js";
import type { GetClientsQueryData } from "./clients.schema.js";

export async function getClients(
    role: Role,
    query: GetClientsQueryData
): Promise<Client[]> {
    const result = await withRoleTransaction(role, (client) => {
        return client.query<Client>(`
            SELECT * FROM provider.client
            WHERE ($1::text IS NULL OR full_name ILIKE '%' || $1 || '%')
              AND ($2::text IS NULL OR address ILIKE '%' || $2 || '%')
            ORDER BY id ${query.sortOrder === "desc" ? "DESC" : "ASC"};
        `, [query.search, query.address]);
    });

    return result.rows;
}

export async function getClient(role: Role, id: Client["id"]): Promise<Client | null> {
    const result = await withRoleTransaction(role, (client) => {
        return client.query<Client>(`
            SELECT * FROM provider.client
            WHERE id = $1;
        `, [id]);
    });

    return result.rows[0] ?? null;
}

export async function createClient(role: Role, data: CreateClientRequest): Promise<void> {
    await withRoleTransaction(role, (client) => {
        return client.query(`
            CALL provider.create_client($1, $2, $3, $4);
        `, [data.full_name, data.phone, data.email, data.address]);
    })
}

export async function updateClient(role: Role, id: Client["id"], data: UpdateClientRequest): Promise<boolean> {
    
    return await withRoleTransaction(role, async (client) => {
        const oldData = await client.query<Client>(`
            SELECT * FROM provider.client
            WHERE id = $1
            FOR UPDATE;
        `, [id]);

        if (!oldData.rows[0]) return false;

        const newData = {
            ...oldData.rows[0],
            ...data
        }

        await client.query(`
            CALL provider.update_client($1, $2, $3, $4, $5);
        `, [id, newData.full_name, newData.phone,  newData.email, newData.address]);

        return true;
    });
}

export async function deleteClient(role: Role, id: Client["id"]): Promise<boolean> {
    return await withRoleTransaction(role, async (client) => {
        const result = await client.query(`
            DELETE FROM provider.client
            WHERE id = $1
        `, [id]);

        return result.rowCount === 1;
    });
}

export async function getClientAddresses(role: Role): Promise<string[]> {
    return await withRoleTransaction(role, async (client) => {
        const result = await client.query<Pick<Client, "address">>(`
            SELECT DISTINCT address
            FROM provider.client
            ORDER BY address ASC
        `);

        return result.rows.map(val => val.address)
    })
}