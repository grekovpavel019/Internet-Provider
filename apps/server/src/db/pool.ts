import { Pool } from "pg";
import { env } from "../config/config.js";

const pool = new Pool({
    connectionString: env.DATABASE_URL
});

export default pool;