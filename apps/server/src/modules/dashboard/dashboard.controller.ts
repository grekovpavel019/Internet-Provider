import type { Request, Response } from "express";
import { getDashboard } from "./dashboard.repository.js";

export async function getDashboardController(req: Request, res: Response) {
    const role = req.session.role!;

    const dashboardPage = getDashboard(role);

    return res.status(200).send({
        dashboardPage
    });
}