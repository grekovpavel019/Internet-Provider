import app from "./app.js"
import { env } from "./config/config.js"

const PORT = env.PORT;
const HOST = env.HOST;

app.listen(PORT, HOST, () => {
    console.log(`Сервер запущен на ${HOST}:${PORT}`);
})