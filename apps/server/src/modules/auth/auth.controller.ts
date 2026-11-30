import type { Response, Request } from "express";

import type { AuthResponse, ErrorResponse } from "@packages/contracts";
import { loginSchema } from "./auth.schema.js";

export function login(req: Request, res: Response) {
    const body: unknown = req.body;
    const result = loginSchema.safeParse(body);

    if (!result.success) {
        const error: ErrorResponse = {
            message: "Некорректная роль пользователя"
        }

        return res.status(400).json(error);
    }

    req.session.regenerate((err) => {
        if (err) {
            const error: ErrorResponse = {
                message: "Не удалось создать сессию"
            }
            return res.status(500).json(error);
        }

        req.session.role = result.data.role;

        req.session.save((err) => {
            if (err) {
                const error: ErrorResponse = {
                    message: "Не удалось сохранить сессию"
                }
                return res.status(500).json(error);
            }


            const response: AuthResponse = {
                role: result.data.role
            }
            return res.status(200).json(response)
        });
    });
}