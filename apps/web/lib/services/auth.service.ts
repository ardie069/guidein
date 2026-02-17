import { apiFetch } from "../api/client";
import { API_ENDPOINTS } from "../api/endpoints";

type AuthResponse = {
  code: number;
  status: string;
  data: {
    access_token: string;
  };
};

export async function loginService(data: { email: string; password: string }) {
  return apiFetch<AuthResponse>(API_ENDPOINTS.auth.login, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function registerService(data: {
  name: string;
  email: string;
  password: string;
}) {
  return apiFetch<AuthResponse>(API_ENDPOINTS.auth.register, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
