import type { Request, Response } from "express";
import { getErrors } from "./errors.repository.js";

export async function getErrorsController(req: Request, res: Response) {
    const role = req.session.role!;

    const errors = await getErrors(role);

    return res.status(200).json(errors)
}