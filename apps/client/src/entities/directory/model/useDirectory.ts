import { useState, useEffect } from "react";

import type {
    DirectoryName,
    DirectoryRow
} from "@packages/contracts";

import { getDirectory } from "../api/directory";
import { getApiError } from "@shared/api/getApiError";

export function useDirectory() {
    const [table, setTable] = useState<DirectoryName>("service");
    const [rows, setRows] = useState<DirectoryRow[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        async function fetchDirectory() {
            setIsLoading(true);
            setError(null);
            setRows([]);

            try {
                const result = await getDirectory(table);

                if (!cancelled) {
                    setRows(result);
                }
            } catch (e) {
                if (!cancelled) {
                    setError(getApiError(e));
                }
            } finally {
                if (!cancelled) {
                    setIsLoading(false);
                }
            }
        }

        fetchDirectory();

        return () => {
            cancelled = true;
        };
    }, [table]);

    return {
        table,
        setTable,
        rows,
        isLoading,
        error
    };
}