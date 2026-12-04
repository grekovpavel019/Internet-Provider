import type { Request, Response } from "express";
import {
    getContracts,
    createContract
} from "./contracts.repository.js";

import {
    updateContract,
    deleteContract
} from "./contracts.repository.js";

import {
    contractIdSchema,
    updateContractSchema
} from "./contracts.schema.js";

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

export async function updateContractController(
    req: Request,
    res: Response
) {
    const id = contractIdSchema.safeParse(req.params.id);
    const data = updateContractSchema.safeParse(req.body);

    if (!id.success || !data.success) {
        return res.status(400).json({
            message: "Некорректные данные договора"
        });
    }

    const role = req.session.role!;

    const success = await updateContract(
        role,
        id.data,
        data.data
    );

    if (!success) {
        return res.status(404).json({
            message: "Договор не найден"
        });
    }

    return res.status(204).send();
}

export async function deleteContractController(
    req: Request,
    res: Response
) {
    const id = contractIdSchema.safeParse(req.params.id);

    if (!id.success) {
        return res.status(400).json({
            message: "Некорректный ID договора"
        });
    }

    const role = req.session.role!;

    const success = await deleteContract(role, id.data);

    if (!success) {
        return res.status(404).json({
            message: "Договор не найден"
        });
    }

    return res.status(204).send();
}