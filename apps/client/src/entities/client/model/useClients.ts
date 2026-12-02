import { useCallback, useEffect, useState } from "react";
import type { Client, CreateClientRequest, UpdateClientRequest } from "@packages/contracts";
import { getClients, createClient, updateClient, deleteClient } from "../api/client";
import { getApiError } from "@shared/api/getApiError";

export function useClients() {
    const [clients, setClients] = useState<Client[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchClients = useCallback(async () => {
        setError(null);
        setIsLoading(true);

        try {
            const result = await getClients();
            setClients(result);
        } catch (e) {
            setError(getApiError(e));
        } finally {
            setIsLoading(false);
        }
    }, [])

    const addClient = async (data: CreateClientRequest) => {
        setError(null);
        setIsLoading(true);

        try {
            await createClient(data);
            await fetchClients();
            
            return true;
        } catch (e) {
            setError(getApiError(e));

            return false;
        } finally {
            setIsLoading(false);
        }
    }

    const editClient = async (id: Client["id"], data: UpdateClientRequest) => {
        setError(null);
        setIsLoading(true);

        try {
            await updateClient(id, data);
            await fetchClients();
        } catch (e) {
            setError(getApiError(e));
        } finally {
            setIsLoading(false);
        }
    }

    const removeClient = async (id: Client["id"]) => {
        setError(null);
        setIsLoading(true);

        try {
            await deleteClient(id);
            await fetchClients();
        } catch (e) {
            setError(getApiError(e));
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchClients();
    }, [fetchClients]);

    return {
        clients,
        isLoading,
        error,
        fetchClients,
        addClient,
        editClient,
        removeClient
    }
}