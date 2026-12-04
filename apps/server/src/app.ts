import express, { type Express, type Response, type Request } from "express";
import { env } from "./config/config.js"
import { sessionMiddleware } from "./config/session.js";

import authRouter from "./modules/auth/auth.routes.js";
import clientsRouter from "./modules/clients/clients.routes.js";

import cors from "cors"
import dashboardRouter from "./modules/dashboard/dashboard.routers.js";
import reportsRouter from "./modules/reports/reports.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import errorsRouter from "./modules/errors/errors.routes.js";
import tariffsRouter from "./modules/tariffs/tariffs.routes.js";
import contractsRouter from "./modules/contracts/contracts.routes.js";
import directoriesRouter from "./modules/directories/directories.routes.js";

const app: Express = express();

app.use(cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true
}));

app.use(express.json());

app.use(sessionMiddleware);

app.use("/api/auth", authRouter);
app.use("/api/clients", clientsRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/reports", reportsRouter);
app.use("/api/errors", errorsRouter);
app.use("/api/tariffs", tariffsRouter);
app.use("/api/contracts", contractsRouter);
app.use("/api/directories", directoriesRouter);

app.get("/api/health", (req: Request, res: Response) => {
    res.status(200).json({
        status: "OK",
        timeStamp: new Date().toISOString()
    })
})

app.use(errorHandler);

export default app;