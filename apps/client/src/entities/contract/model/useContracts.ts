import type {
    Contract,
    CreateContractRequest,
    UpdateContractRequest
} from "@packages/contracts";

import { useState, useCallback, useEffect } from "react";
import { getApiError } from "@shared/api/getApiError";

import {
    getContracts,
    createContract,
    updateContract,
    deleteContract
} from "../api/contract";

export function useContracts() {
    const [contracts, setContracts] = useState<Contract[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchContracts = useCallback(async () => {
        setError(null);
        setIsLoading(true);

        try {
            const result = await getContracts();
            setContracts(result);
        } catch (e) {
            setError(getApiError(e));
        } finally {
            setIsLoading(false);
        }
    }, []);

    const addContract = async (
        data: CreateContractRequest
    ): Promise<boolean> => {
        setError(null);

        try {
            await createContract(data);
            await fetchContracts();

            return true;
        } catch (e) {
            setError(getApiError(e));
            return false;
        }
    };

    const editContract = async (
        id: number,
        data: UpdateContractRequest
    ): Promise<boolean> => {
        setError(null);

        try {
            await updateContract(id, data);
            await fetchContracts();

            return true;
        } catch (e) {
            setError(getApiError(e));
            return false;
        }
    };

    const removeContract = async (
        id: number
    ): Promise<boolean> => {
        setError(null);

        try {
            await deleteContract(id);
            await fetchContracts();

            return true;
        } catch (e) {
            setError(getApiError(e));
            return false;
        }
    };

    useEffect(() => {
        fetchContracts();
    }, [fetchContracts]);

    return {
        contracts,
        isLoading,
        error,
        addContract,
        editContract,
        removeContract
    };
}