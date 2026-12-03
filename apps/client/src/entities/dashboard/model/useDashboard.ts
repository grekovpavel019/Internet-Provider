import type { DashboardResponse } from "@packages/contracts"
import { useState, useCallback, useEffect } from "react";
import { getApiError } from "@shared/api/getApiError";
import { getDashboard } from "../api/dashboard";

export function useDashboard() {
    const [dashboard, setDashboard] = useState<DashboardResponse>();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchDashboard= useCallback(async () => {
        setError(null);
        setIsLoading(true);

        try {
            const result = await getDashboard();
            setDashboard(result);
        } catch (e) {
            setError(getApiError(e));
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDashboard()
    }, [fetchDashboard]);

    return {
        dashboard,
        isLoading,
        error
    }
}