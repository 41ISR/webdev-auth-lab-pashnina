import { create } from "zustand";
import { api } from "../api/api";

export const useItemStore = create((set) => ({
    item: [],
    getItems: async () => {
        try {
            const res = await api.getItems()
            set({item: res.data})
        } catch (error) {
            console.error(error)
        }
    }
}))