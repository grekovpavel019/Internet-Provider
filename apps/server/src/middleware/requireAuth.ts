import type { ErrorResponse } from "@packages/contracts";
import type {
    Request,
    Response,
    NextFunction
} from "express"

export function requireAuth(req: Request, res: Response, next: NextFunction) {
    const role = req.session.role;

    if (!role) {
        const error: ErrorResponse = {
            message: "Не авторизован"
        }
        return res.status(401).json(error);
    }

    return next();
}