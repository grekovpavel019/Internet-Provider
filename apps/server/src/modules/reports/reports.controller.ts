import type { Request, Response } from "express";
import { getReports } from "./reports.repository.js";

export async function getReportsController(req: Request, res: Response) {
    const role = req.session.role!;

    const reportsPage = await getReports(role);

    return res.status(200).json(reportsPage)
}