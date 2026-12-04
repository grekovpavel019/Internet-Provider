import type { Request, Response } from "express";

import { getDirectory } from "./directories.repository.js";
import { directoryNameSchema } from "./directories.schema.js";

export async function getDirectoryController(
    req: Request,
    res: Response
) {
    const result = directoryNameSchema.safeParse(req.params.table);

    if (!result.success) {
        return res.status(400).json({
            message: "Некорректное название таблицы"
        });
    }

    const role = req.session.role!;

    const rows = await getDirectory(role, result.data);

    return res.status(200).json(rows);
}