import type { ErrorLog } from "@packages/contracts";
import { httpClient } from "@shared/api";

export async function getErrors(): Promise<ErrorLog[]> {
    const response = await httpClient.get<ErrorLog[]>("/api/errors");

    return response.data;
}