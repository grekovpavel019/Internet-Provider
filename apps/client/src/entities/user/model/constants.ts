import type { Role } from "@packages/contracts";

export const ROLES: Record<Role, string> = {
    admin: "Администратор",
    user: "Пользователь",
    guest: "Гость"
};