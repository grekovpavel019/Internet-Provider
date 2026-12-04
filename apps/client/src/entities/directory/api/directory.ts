import type {
    DirectoryName,
    DirectoryRow
} from "@packages/contracts";

import { httpClient } from "@shared/api";

export async function getDirectory(
    table: DirectoryName
): Promise<DirectoryRow[]> {
    const response = await httpClient.get<DirectoryRow[]>(
        `/api/directories/${table}`
    );

    return response.data;
}