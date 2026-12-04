import type { Request, Response } from "express";
import { getTariffs } from "./tariffs.repository.js";

export async function getTariffsController(
    req: Request,
    res: Response
) {
    const role = req.session.role!;
    const tariffs = await getTariffs(role);

    return res.status(200).json(tariffs);
}