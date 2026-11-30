import connectPgSimple from "connect-pg-simple";
import session from "express-session";
import pool from "../db/pool.js";
import { env } from "./config.js";

const PGStore = connectPgSimple(session);

export const sessionMiddleware = session({
    name: "sessionId",
    secret: env.SESSION_SECRET,
    saveUninitialized: false,
    resave: false,
    
    store: new PGStore({
        pool,
        schemaName: "auth",
        tableName: "session",
        createTableIfMissing: false
    }),

    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        maxAge: 24 * 60 * 60 * 1000
    }

});