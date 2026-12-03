import pool from "../../db/pool.js";

export async function logError(
    message: string,
    details?: string
): Promise<void> {
    await pool.query(`
        INSERT INTO errors.error_log (message, details)
        VALUES ($1, $2)   
    `, [message, details ?? null]);
}