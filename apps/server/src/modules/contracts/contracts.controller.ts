import type { Request, Response } from "express";
import {
    getContracts,
    createContract
} from "./contracts.repository.js";

import { createContractSchema } from "./contracts.schema.js";

export async function getContractsController(
    req: Request,
    res: Response
) {
    const role = req.session.role!;
    const contracts = await getContracts(role);

    return res.status(200).json(contracts);
}

export async function createContractController(
    req: Request,
    res: Response
) {
    const result = createContractSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Некорректные данные договора"
        });
    }

    const role = req.session.role!;

    await createContract(role, result.data);

    return res.status(201).send();
}