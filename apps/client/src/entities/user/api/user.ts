import type { LoginRequest, AuthResponse } from "@packages/contracts";
import { httpClient } from "@shared/api";

export async function login(data: LoginRequest): Promise<AuthResponse> {
    const response = await httpClient.post<AuthResponse>("/api/auth/login", data);

    return response.data;
}

export async function logout(): Promise<void> {
    await httpClient.post("/api/auth/logout");
}

export async function getMe(): Promise<AuthResponse> {
    const response = await httpClient.get<AuthResponse>("/api/auth/me");

    return response.data
}