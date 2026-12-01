import { create } from "zustand";

import type { UserStore } from "./types";

import { 
    login as loginRequest,
    logout as logoutRequest,
    getMe
} from "../api/user";

import { getApiError } from "@shared/api/getApiError";

import axios from "axios";

export const useUser = create<UserStore>((set, get) => ({
    role: null,
    login: async (data) => {
        try {
            set({ error: null, isLoading: true })

            const response = await loginRequest(data);
            set({ role: response.role })
            
        } catch (e) {
            set({ error: getApiError(e) })
        } finally {
            set({ isLoading: false })
        }
    },

    logout: async () => {
        try {
            set({ error: null, isLoading: true })

            await logoutRequest();
            set({ role: null });
            
        } catch (e) {
            set({ error: getApiError(e) });
        } finally {
            set({ isLoading: false })
        }
    },

    isLoading: false,
    isInitialized: false,
    error: null,

    initialize: async () => {

        if (get().isInitialized || get().isLoading) return;

        try {
            set({ error: null, isLoading: true })

            const response = await getMe();
            set({ role: response.role })
            
        } catch (e) {
            if (axios.isAxiosError(e) && e.response?.status === 401) {
                set({ role: null });
            } else {
                set({ error: getApiError(e) });
            }
        } finally {
            set({ isLoading: false, isInitialized: true })
        }
    }
}));