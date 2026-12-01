import type { Role } from "@packages/contracts"
import pool from "./pool.js"

import type { PoolClient } from "pg"

const roles: Record<Role, string> = {
    "admin": "provider_admin",
    "user": "provider_user",
    "guest": "provider_guest"
}

export async function withRoleTransaction<T>(
    role: Role,
    callback: (client: PoolClient) => Promise<T>
): Promise<T> {
    const client = await pool.connect();

    let destroyClient: boolean = false;

    try {
        await client.query(`
            BEGIN;
            SET LOCAL ROLE ${roles[role]};
        `);

        const result = await callback(client);

        destroyClient = false;

        await client.query(`
            COMMIT;    
        `);

        return result;
    } catch (e) {

        try {
            await client.query(`
                ROLLBACK;    
            `);
        } catch (rollbackError) {
            destroyClient = true;
        }

        throw e;

    } finally {
        client.release(destroyClient);
    }
}