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

export function logout(req: Request, res: Response) {
    req.session.destroy((err) => {
        if (err) {
            const error: ErrorResponse = {
                message: "Ошибка уничтожения сессии"
            }
            return res.status(500).json(error)
        }

        res.clearCookie("sessionId", {
            httpOnly: true,
            sameSite: "lax",
            secure: false,
            path: "/"
        });

        return res.status(204).end();
    })
}

export function getMe(req: Request, res: Response) {
    const role = req.session.role;

    if (!role) {
        const error: ErrorResponse = {
            message: "Не авторизован"
        }
        return res.status(401).json(error)
    }

    const response: AuthResponse = {
        role
    }
    return res.status(200).json(response);
}