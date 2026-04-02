import type { Category } from "../../types";
import { apiFetch } from "./client";

export function getCategories(): Promise<Category[]> {
  return apiFetch<Category[]>("/categories");
}
