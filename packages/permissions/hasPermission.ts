import type { Permission } from './types';
import type { Role } from "../contracts";
import { ROLE_PERMISSIONS } from './constants';

export function hasPermission(role: Role | null, permission: Permission): boolean {
    if (role === null) {
        return false;
    }

    return ROLE_PERMISSIONS[role].includes(permission);
}