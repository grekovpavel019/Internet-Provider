import type { ReportsResponse } from "@packages/contracts";
import { httpClient } from "@shared/api";

export async function getReports(): Promise<ReportsResponse> {
    const response = await httpClient.get<ReportsResponse>("/api/reports");

    return response.data;
}