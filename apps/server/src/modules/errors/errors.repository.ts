import pool from "../../db/pool.js";

import type { ErrorLog, Role } from "@packages/contracts";
import { withRoleTransaction } from "../../db/withRoleTransaction.js";

type ErrorLogRow = Omit<ErrorLog, "created_at"> & {
    created_at: Date;
}

export async function logError(
    message: string,
    details?: string
): Promise<void> {
    await pool.query(`
        INSERT INTO errors.error_log (message, details)
        VALUES ($1, $2);
    `, [message, details ?? null]);
}

export async function getErrors(role: Role): Promise<ErrorLog[]> {
    const result = await withRoleTransaction(role, (client) => {
        return client.query<ErrorLogRow>(`
            SELECT * FROM errors.error_log
            ORDER BY id DESC;
        `)
    });

    const errors = result.rows.map(error => ({
        ...error,
        created_at: error.created_at.toISOString()
    }));

    return errors;
}