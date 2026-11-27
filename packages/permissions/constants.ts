import type { Role } from './../contracts';
import type { Permission } from './types';

export const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
    admin: ["create", "read", "update", "delete", "print"],
    user: ["create", "read", "update", "print"],
    guest: ["read", "print"]
}