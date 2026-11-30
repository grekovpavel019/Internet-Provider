import * as z from "zod";

import type { LoginRequest } from "@packages/contracts"

export const loginSchema: z.ZodType<LoginRequest> = z.object({
    role: z.enum(["admin", "guest", "user"])
});