import axios from "axios"
import type { ErrorResponse } from "@packages/contracts";

export function getApiError(error: unknown): string {
    if (axios.isAxiosError<ErrorResponse>(error)) {
        if (!error.response) return "Не удалось подключиться к серверу";

        const response = error.response.data?.message;
        if (typeof response === "string") return response;

        return "Серверная ошибка";
    }

    return "Неизвестная ошибка";
}