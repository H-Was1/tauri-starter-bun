import axios from "axios";

export const baseUrl = import.meta.env.VITE_API_URL as string;

const axiosInstance = axios.create({
  baseURL: baseUrl,
});