import type { ErrorLog } from "@packages/contracts"
import { useState, useCallback, useEffect } from "react";
import { getApiError } from "@shared/api/getApiError";
import { getErrors } from "../api/errors";

export function useErrors() {
    const [errorLog, setErrorLog] = useState<ErrorLog[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchErrorLog= useCallback(async () => {
        setError(null);
        setIsLoading(true);

        try {
            const result = await getErrors();
            setErrorLog(result);
        } catch (e) {
            setError(getApiError(e));
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchErrorLog()
    }, [fetchErrorLog]);

    return {
        errorLog,
        isLoading,
        error
    }
}