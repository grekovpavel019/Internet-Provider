import { useCallback, useEffect, useState } from "react";
import type { Client, CreateClientRequest, UpdateClientRequest } from "@packages/contracts";
import { getClients, createClient, updateClient, deleteClient, getClientAddresses } from "../api/client";
import { getApiError } from "@shared/api/getApiError";
import type { GetClientsQuery } from "@packages/contracts";

export function useClients() {
    const [clients, setClients] = useState<Client[]>([]);
    const [addresses, setAddresses] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [query, setQuery] = useState<GetClientsQuery>();

    const fetchClients = useCallback(async () => {
        setError(null);
        setIsLoading(true);

        try {
            const result = await getClients(query);
            setClients(result);
        } catch (e) {
            setError(getApiError(e));
        } finally {
            setIsLoading(false);
        }
    }, [query]);

    const fetchAddresses = useCallback(async () => {
        setError(null);
        setIsLoading(true);

        try {
            const result = await getClientAddresses();
            setAddresses(result);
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
            await fetchAddresses();
        } catch (e) {
            setError(getApiError(e));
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
            await fetchAddresses();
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
            await fetchAddresses();
        } catch (e) {
            setError(getApiError(e));
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchClients();
        fetchAddresses()
    }, [fetchClients, fetchAddresses]);

    useEffect(() => {
        fetchAddresses()
    }, [fetchAddresses]);

    return {
        clients,
        isLoading,
        error,
        fetchClients,
        addClient,
        editClient,
        removeClient,
        query,
        setQuery,
        addresses
    }
}