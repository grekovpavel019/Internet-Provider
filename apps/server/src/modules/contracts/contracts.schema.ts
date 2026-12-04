import { z } from "zod";
import type {
    CreateContractRequest,
    UpdateContractRequest
} from "@packages/contracts";

export const contractIdSchema = z.coerce.number().int().min(1);

export const createContractSchema = z.object({
    contract_information: z.string().trim().min(1),
    start_date: z.iso.date(),
    client_id: z.number().int().min(1),
    tariff_id: z.number().int().min(1)
}) satisfies z.ZodType<CreateContractRequest>;

export const updateContractSchema = createContractSchema
    .partial()
    .strict()
    .transform((data): UpdateContractRequest => {
        const result: UpdateContractRequest = {};

        if (data.contract_information !== undefined) {
            result.contract_information = data.contract_information;
        }

        if (data.start_date !== undefined) {
            result.start_date = data.start_date;
        }

        if (data.client_id !== undefined) {
            result.client_id = data.client_id;
        }

        if (data.tariff_id !== undefined) {
            result.tariff_id = data.tariff_id;
        }

        return result;
    })
    .refine(data => Object.keys(data).length > 0);