import type {
    DirectoryName,
    DirectoryRow,
    Role
} from "@packages/contracts";

import { withRoleTransaction } from "../../db/withRoleTransaction.js";

const queries: Record<DirectoryName, string> = {
    service: `
        SELECT
            id,
            name,
            price::float8 AS price,
            description
        FROM provider.service
        ORDER BY id ASC;
    `,

    connection_type: `
        SELECT *
        FROM provider.connection_type
        ORDER BY id ASC;
    `,

    payment_method: `
        SELECT *
        FROM provider.payment_method
        ORDER BY id ASC;
    `,

    connection: `
        SELECT
            cn.id,
            cn.contract_id,
            cl.full_name,
            ct.name AS connection_type,
            cn.connection_date::text AS connection_date,
            cn.status
        FROM provider.connection AS cn
        JOIN provider.connection_type AS ct
            ON ct.id = cn.connection_type_id
        JOIN provider.contract AS c
            ON c.id = cn.contract_id
        JOIN provider.client AS cl
            ON cl.id = c.client_id
        ORDER BY cn.id ASC;
    `,

    payment: `
        SELECT
            p.id,
            p.contract_id,
            cl.full_name,
            pm.name AS payment_method,
            p.amount::float8 AS amount,
            p.payment_date::text AS payment_date
        FROM provider.payment AS p
        JOIN provider.payment_method AS pm
            ON pm.id = p.payment_method_id
        JOIN provider.contract AS c
            ON c.id = p.contract_id
        JOIN provider.client AS cl
            ON cl.id = c.client_id
        ORDER BY p.id ASC;
    `,

    support_request: `
        SELECT
            sr.id,
            cl.full_name,
            sr.subject,
            sr.description,
            sr.created_at::text AS created_at,
            sr.status,
            sr.resolved_at::text AS resolved_at
        FROM provider.support_request AS sr
        JOIN provider.client AS cl
            ON cl.id = sr.client_id
        ORDER BY sr.id ASC;
    `,

    contract_service: `
        SELECT
            cs.contract_id,
            cs.service_id,
            cl.full_name,
            s.name AS service_name,
            cs.connected_at::text AS connected_at
        FROM provider.contract_service AS cs
        JOIN provider.service AS s
            ON s.id = cs.service_id
        JOIN provider.contract AS c
            ON c.id = cs.contract_id
        JOIN provider.client AS cl
            ON cl.id = c.client_id
        ORDER BY cs.contract_id ASC, cs.service_id ASC;
    `
};

export async function getDirectory(
    role: Role,
    table: DirectoryName
): Promise<DirectoryRow[]> {
    const result = await withRoleTransaction(role, client => {
        return client.query<DirectoryRow>(queries[table]);
    });

    return result.rows;
}