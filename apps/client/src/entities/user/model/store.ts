import { create } from "zustand";

import type { UserStore } from "./types";

import { 
    login as loginRequest,
    logout as logoutRequest,
    getMe
} from "../api/user";

import axios from "axios";

export const useUser = create<UserStore>((set) => ({
    role: null,
    login: async (data) => {
        try {
            set({ error: null, isLoading: true })

            const response = await loginRequest(data);
            set({ role: response.role })
            
        } catch (e) {
            set({ error: "Ошибка: " + e })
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
            set({ error: "Ошибка: " + e });
        } finally {
            set({ isLoading: false })
        }
    },

    isLoading: false,
    isInitialized: false,
    error: null,

    initialize: async () => {

        try {
            set({ error: null, isLoading: true })

            const response = await getMe();
            set({ role: response.role })
            
        } catch (e) {
            if (axios.isAxiosError(e) && e.response?.status === 401) {
                set({ role: null });
            } else {
                set({ error: "Ошибка: " + e });
            }
        } finally {
            set({ isLoading: false, isInitialized: true })
        }
    }
}));