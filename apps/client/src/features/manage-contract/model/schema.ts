import { z } from "zod";

export const contractFormSchema = z.object({
    contract_information: z.string()
        .trim()
        .min(1, "Введите информацию о договоре"),

    start_date: z.iso.date("Укажите корректную дату"),

    client_id: z.number()
        .int()
        .min(1, "Выберите клиента"),

    tariff_id: z.number()
        .int()
        .min(1, "Выберите тариф")
});

export type ContractFormData = z.infer<typeof contractFormSchema>;