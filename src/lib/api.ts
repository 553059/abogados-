import axios from "axios";

export const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

export function readApiError(error: any, fallbackMessage: string) {
  return (
    error?.response?.data?.detail ||
    error?.message ||
    fallbackMessage ||
    "Ocurrio un error inesperado."
  );
}
