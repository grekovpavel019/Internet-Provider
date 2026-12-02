import type { CreateClientRequest, UpdateClientRequest, Client, GetClientsQuery } from "@packages/contracts";
import { httpClient } from "@shared/api";

export async function getClients(query?: GetClientsQuery): Promise<Client[]> {
    const response = await httpClient.get<Client[]>("/api/clients", {
        params: query
    });

    return response.data;
}

export async function getClient(id: Client["id"]): Promise<Client> {
    const response = await httpClient.get<Client>(`/api/clients/${id}`);

    return response.data;
}

export async function createClient(data: CreateClientRequest): Promise<void> {
    await httpClient.post("/api/clients", data);
}

export async function updateClient(id: Client["id"], data: UpdateClientRequest): Promise<void> {
    await httpClient.patch(`/api/clients/${id}`, data);
}

export async function deleteClient(id: Client["id"]): Promise<void> {
    await httpClient.delete(`/api/clients/${id}`);
}

export async function getClientAddresses(): Promise<string[]> {
    const response = await httpClient.get("/api/clients/addresses");
    
    return response.data;
}