import type { Tariff } from "@packages/contracts";
import { httpClient } from "@shared/api";

export async function getTariffs(): Promise<Tariff[]> {
    const response = await httpClient.get<Tariff[]>("/api/tariffs");
    return response.data;
}