import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import type {
    Client,
    Tariff,
    Contract,
    CreateContractRequest
} from "@packages/contracts";

import { getClients } from "@entities/client/api/client";
import { getTariffs } from "@entities/tariff/api/tariff";
import { getApiError } from "@shared/api/getApiError";

import Button from "@shared/components/Button";
import Input from "@shared/components/Input";

import {
    contractFormSchema,
    type ContractFormData
} from "../model/schema";

interface ContractFormProps {
    mode: "add" | "edit";
    initialValues?: Contract | undefined;
    onSubmit: (data: CreateContractRequest) => Promise<void>;
}

const ContractForm = ({
    mode,
    initialValues,
    onSubmit
}: ContractFormProps) => {

    const [clients, setClients] = useState<Client[]>([]);
    const [tariffs, setTariffs] = useState<Tariff[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<ContractFormData>({
        resolver: zodResolver(contractFormSchema),
        defaultValues: {
            contract_information:
                initialValues?.contract_information ?? "",

            start_date:
                initialValues?.start_date ?? "",

            client_id:
                initialValues?.client_id ?? 0,

            tariff_id:
                initialValues?.tariff_id ?? 0
        }
    });

    useEffect(() => {
        async function fetchOptions() {
            try {
                const [clientsResult, tariffsResult] =
                    await Promise.all([
                        getClients(),
                        getTariffs()
                    ]);

                setClients(clientsResult);
                setTariffs(tariffsResult);
            } catch (e) {
                setError(getApiError(e));
            } finally {
                setIsLoading(false);
            }
        }

        fetchOptions();
    }, []);

    if (isLoading) {
        return <p>Загрузка...</p>;
    }

    if (error) {
        return (
            <p className="text-(--color-danger)">
                {error}
            </p>
        );
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
            noValidate
        >
            <div className="flex flex-col gap-1">
                <label>Клиент</label>

                <select
                    {...register("client_id", {
                        valueAsNumber: true
                    })}
                    className="border rounded-md p-2"
                >
                    <option value={0}>
                        Выберите клиента
                    </option>

                    {clients.map(client => (
                        <option
                            key={client.id}
                            value={client.id}
                        >
                            {client.full_name}
                        </option>
                    ))}
                </select>

                {errors.client_id && (
                    <span className="text-(--color-danger)">
                        {errors.client_id.message}
                    </span>
                )}
            </div>

            <div className="flex flex-col gap-1">
                <label>Тариф</label>

                <select
                    {...register("tariff_id", {
                        valueAsNumber: true
                    })}
                    className="border rounded-md p-2"
                >
                    <option value={0}>
                        Выберите тариф
                    </option>

                    {tariffs.map(tariff => (
                        <option
                            key={tariff.id}
                            value={tariff.id}
                        >
                            {tariff.name} — {tariff.monthly_fee} ₽
                        </option>
                    ))}
                </select>

                {errors.tariff_id && (
                    <span className="text-(--color-danger)">
                        {errors.tariff_id.message}
                    </span>
                )}
            </div>

            <Input
                label="Дата заключения"
                type="date"
                {...register("start_date")}
                error={errors.start_date?.message}
            />

            <div className="flex flex-col gap-1">
                <label>Информация о договоре</label>

                <textarea
                    {...register("contract_information")}
                    className="border rounded-md p-2"
                    rows={4}
                />

                {errors.contract_information && (
                    <span className="text-(--color-danger)">
                        {errors.contract_information.message}
                    </span>
                )}
            </div>

            <Button
                type="submit"
                disabled={isSubmitting}
            >
                {
                    mode === "add"
                        ? "Создать договор"
                        : "Сохранить изменения"
                }
            </Button>
        </form>
    );
};

export default ContractForm;