import { hasPermission, type Permission } from "@packages/permissions"
import { useUser } from "./store"

export function usePermissions(permission: Permission): boolean {
    const role = useUser((state) => state.role);

    return hasPermission(role, permission);
}