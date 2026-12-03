import type { ReportsResponse } from "@packages/contracts"
import { useState, useCallback, useEffect } from "react";
import { getApiError } from "@shared/api/getApiError";
import { getReports } from "../api/reports";

export function useReports() {
    const [reports, setReports] = useState<ReportsResponse>();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchReports= useCallback(async () => {
        setError(null);
        setIsLoading(true);

        try {
            const result = await getReports();
            setReports(result);
        } catch (e) {
            setError(getApiError(e));
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchReports()
    }, [fetchReports]);

    return {
        reports,
        isLoading,
        error
    }
}