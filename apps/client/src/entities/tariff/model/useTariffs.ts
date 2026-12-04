import type { Tariff } from "@packages/contracts";
import { useState, useCallback, useEffect } from "react";
import { getApiError } from "@shared/api/getApiError";
import { getTariffs } from "../api/tariff";

export function useTariffs() {
    const [tariffs, setTariffs] = useState<Tariff[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchTariffs = useCallback(async () => {
        setError(null);
        setIsLoading(true);

        try {
            const result = await getTariffs();
            setTariffs(result);
        } catch (e) {
            setError(getApiError(e));
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTariffs();
    }, [fetchTariffs]);

    return {
        tariffs,
        isLoading,
        error
    };
}