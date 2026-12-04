import type {
    Contract,
    CreateContractRequest,
    UpdateContractRequest
} from "@packages/contracts";

import { httpClient } from "@shared/api";

export async function getContracts(): Promise<Contract[]> {
    const response = await httpClient.get<Contract[]>("/api/contracts");

    return response.data;
}

export async function createContract(
    data: CreateContractRequest
): Promise<void> {
    await httpClient.post("/api/contracts", data);
}

export async function updateContract(
    id: number,
    data: UpdateContractRequest
): Promise<void> {
    await httpClient.patch(`/api/contracts/${id}`, data);
}

export async function deleteContract(id: number): Promise<void> {
    await httpClient.delete(`/api/contracts/${id}`);
}