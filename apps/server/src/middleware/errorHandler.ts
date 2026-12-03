import type { NextFunction, Request, Response } from "express";
import { logError } from "../modules/errors/errors.repository.js";

export async function errorHandler(
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (res.headersSent) {
        return next(err);
    }

    let status = 500;
    let message = "Внутренняя ошибка сервера";

    const origin = `${req.socket.remoteAddress}:${req.socket.remotePort}`;
    const role = req.session.role ?? "Не авторизован";

    if (
        typeof err === "object" &&
        err !== null && 
        "code" in err
    ) {
        switch (err.code) {
            case "42501": {
                status = 403;
                message = "Недостаточно прав"
            } break;

            case "23505": {
                status = 409;
                message = "Такая запись уже существует"
            } break;

            case "23503": {
                status = 409;
                message = "Нарушение связи между записями"
            } break;

            case "23514": {
                status = 400;
                message = "Нарушение ограничений данных"
            } break;

            case "23502": {
                status = 400;
                message = "Не заполнено обязательное поле"
            } break;
        }
    }

    try {
        await logError(message, `${status} | ${req.method} ${req.path} | ORIGIN: ${origin} | ROLE: ${role}`);
    } catch (e) {
        console.log(e);
    }

    return res.status(status).json({
        message
    })
}