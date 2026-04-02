import { ApiError } from "../../types";

const BASE_URL = "https://api.escuelajs.co/api/v1";

export async function apiFetch<T>(
  endpoint: string,
  params?: Record<string, string | number | undefined>,
): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new ApiError(
      response.status,
      `API request failed: ${response.statusText}`,
    );
  }

  return response.json() as Promise<T>;
}
