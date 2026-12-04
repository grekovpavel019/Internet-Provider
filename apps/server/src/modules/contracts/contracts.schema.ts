import { z } from "zod";
import type { CreateContractRequest } from "@packages/contracts";

export const createContractSchema: z.ZodType<CreateContractRequest> =
    z.object({
        contract_information: z.string().trim().min(1),
        start_date: z.iso.date(),
        client_id: z.number().int().min(1),
        tariff_id: z.number().int().min(1)
    });