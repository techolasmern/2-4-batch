import axios from "axios";
import { token } from "./token";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
    const accessToken = token.get();
    config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
});