import type { DashboardResponse } from "@packages/contracts";
import { httpClient } from "@shared/api";

export async function getDashboard(): Promise<DashboardResponse> {
    const response = await httpClient.get<DashboardResponse>("/api/dashboard");

    return response.data;
}