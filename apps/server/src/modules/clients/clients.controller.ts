import type { Client, CreateClientRequest, Role, UpdateClientRequest } from "@packages/contracts";
import { withRoleTransaction } from "../../db/withRoleTransaction.js";

export async function getClients(role: Role): Promise<Client[]> {
    const result = await withRoleTransaction(role, (client) => {
        return client.query<Client>(`
            SELECT * FROM provider.client
        `);
    });

    return result.rows;
}

export async function getClient(role: Role, id: Client["id"]): Promise<Client | null> {
    const result = await withRoleTransaction(role, (client) => {
        return client.query<Client>(`
            SELECT * FROM provider.client
            WHERE id = $1
        `, [id]);
    });

    return result.rows[0] ?? null;
}

export async function createClient(role: Role, data: CreateClientRequest): Promise<void> {
    await withRoleTransaction(role, (client) => {
        return client.query(`
            CALL provider.create_client($1, $2, $3, $4)
        `, [data.full_name, data.phone, data.email, data.address]);
    })
}

export async function updateClient(role: Role, data: UpdateClientRequest): Promise<void> {
    await withRoleTransaction(role, (client) => {
        
    })
}