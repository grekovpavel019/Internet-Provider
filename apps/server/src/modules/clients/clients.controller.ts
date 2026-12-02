import type { Request, Response } from "express";

import { createClient, deleteClient, getClient, getClientAddresses, getClients, updateClient } from "./clients.repository.js";
import { clientIdSchema, createClientSchema, getClientsQuerySchema, updateClientSchema } from "./clients.schema.js";

export async function getClientsController(req: Request, res: Response) {
    const role = req.session.role!;
    const query = getClientsQuerySchema.safeParse(req.query);

    if (!query.success) {
        return res.status(400).json({
            message: "Неправильный формат запроса"
        })
    } 

    const result = await getClients(role, query.data);

    return res.status(200).json(result);
}

export async function getClientController(req: Request, res: Response) {
    const role = req.session.role!;

    const id = clientIdSchema.safeParse(req.params.id);

    if (!id.success) {
        return res.status(400).json({
            message: "Неправильный формат id"
        })
    }

    const result = await getClient(role, id.data);

    if (!result) return res.status(404).json({ message: "Клиент не найден" });

    return res.status(200).json(result)
}

export async function createClientController(req: Request, res: Response) {
    const role = req.session.role!;
    
    const data = createClientSchema.safeParse(req.body);

    if (!data.success) {
        return res.status(400).json({
            message: "Неправильные данные клиента"
        })
    }

    await createClient(role, data.data);

    res.status(201).end();
}

export async function updateClientController(req: Request, res: Response) {
    const role = req.session.role!;

    const data = updateClientSchema.safeParse(req.body);
    const id = clientIdSchema.safeParse(req.params.id);

    if (!data.success) {
        return res.status(400).json({
            message: "Неправильные данные клиента"
        })
    }

    if (!id.success) {
        return res.status(400).json({
            message: "Неправильный id клиента"
        })
    }

    const result = await updateClient(role, id.data, data.data);

    if (!result) return res.status(404).json({ message: "Клиент не найден" });
    return res.status(204).end()
}

export async function deleteClientController(req: Request, res: Response) {
    const role = req.session.role!;

    const id = clientIdSchema.safeParse(req.params.id);

    if (!id.success) {
        return res.status(400).json({
            message: "Неправильный id клиента"
        })
    }

    const result = await deleteClient(role, id.data);

    if (!result) return res.status(404).json({ message: "Клиент не найден" });
    return res.status(204).end()
}

export async function getClientAddressesController(req: Request, res: Response) {
    const role = req.session.role!;

    const result = await getClientAddresses(role);

    return res.status(200).json(result);
}