import axios from "axios";

export const baseUrl = import.meta.env.VITE_API_URL as string;

export const apiClient = axios.create({
  baseURL: baseUrl,
});
