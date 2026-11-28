import express, { type Express, type Response, type Request } from "express";
import { env } from "./config/config.js"

import cors from "cors"

const app: Express = express();

app.use(express.json());

app.use(cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true
}));

app.get("/api/health", (req: Request, res: Response) => {
    res.status(200).json({
        status: "OK",
        timeStamp: new Date().toISOString()
    })
})

export default app;