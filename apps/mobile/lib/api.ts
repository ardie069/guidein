import axios from "axios";
import { getToken } from "./auth-storage";

export const api = axios.create({
  baseURL: "https://localhost:3000",
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
