import axios, { AxiosError } from "axios";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5225";

export type ApiValidationError = {
  title?: string;
  errors?: Record<string, string[]>;
};

export const httpClient = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

export function getApiErrorMessage(error: unknown): string {
  if (!axios.isAxiosError<ApiValidationError>(error)) {
    return error instanceof Error ? error.message : "Неизвестная ошибка.";
  }

  const axiosError = error as AxiosError<ApiValidationError>;
  const problem = axiosError.response?.data;

  if (!problem) {
    return axiosError.message;
  }

  if (problem.errors) {
    return Object.values(problem.errors).flat().join(" ");
  }

  return problem.title ?? axiosError.message;
}
