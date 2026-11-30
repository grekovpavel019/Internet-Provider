import type { Role } from '@packages/contracts';
import "express-session"

declare module "express-session" {
    interface SessionData {
        role?: Role
    }
}