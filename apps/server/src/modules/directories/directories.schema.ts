import { z } from "zod";
import type { DirectoryName } from "@packages/contracts";

export const directoryNameSchema = z.enum([
    "service",
    "connection_type",
    "payment_method",
    "connection",
    "payment",
    "support_request",
    "contract_service"
]) satisfies z.ZodType<DirectoryName>;