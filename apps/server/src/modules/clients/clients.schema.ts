import * as z from "zod";
import type { UpdateClientRequest } from "@packages/contracts";

export const clientIdSchema = z.coerce.number().int().min(1);

export const createClientSchema = z.object({
    full_name: z.string().trim().min(3, "Минимум 3 символа").max(100, "Максимум 100 символов"),
    phone: z.string().trim().regex(
        /^\+[1-9]\d{9,14}$/,
        "Введите номер в формате +79991234567"
    ),
    email: z.email("Неправильный email").max(100, "Максимум 100 символов"),
    address: z.string().trim().min(3, "Минимум 3 символа").max(255, "Максимум 255 символов")
});

export const updateClientSchema = createClientSchema
    .partial()
    .strict()
    .transform((val): UpdateClientRequest => {
        const result: UpdateClientRequest = {};

        if (val.full_name !== undefined) {
            result.full_name = val.full_name;
        }

        if (val.phone !== undefined) {
            result.phone = val.phone;
        }

        if (val.email !== undefined) {
            result.email = val.email;
        }

        if (val.address !== undefined) {
            result.address = val.address;
        }

        return result;
    })
    .refine(
        obj => Object.keys(obj).length !== 0,
        "Передан пустой объект"
    );

export const getClientsQuerySchema = z.object({
    search: z.string().trim().optional(),
    address: z.string().trim().optional(),
    sortOrder: z.enum(["asc", "desc"]).default("asc")
});

export type GetClientsQueryData = z.infer<typeof getClientsQuerySchema>;