import type { LoginRequest, Role } from "@packages/contracts"

export type UserStore = {
    role: Role | null;
    login: (data: LoginRequest) => Promise<void>;
    logout: () => Promise<void>;

    isLoading: boolean;
    isInitialized: boolean;
    error: string | null;

    initialize: () => Promise<void>;
}