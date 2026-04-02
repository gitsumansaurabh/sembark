import type { Product, ProductQueryParams } from "../../types";
import { apiFetch } from "./client";

export function getProducts(params?: ProductQueryParams): Promise<Product[]> {
  return apiFetch<Product[]>(
    "/products",
    params as Record<string, string | number | undefined>,
  );
}

export function getProduct(id: number): Promise<Product> {
  return apiFetch<Product>(`/products/${id}`);
}

export function getProductsByCategory(
  categoryId: number,
  params?: Omit<ProductQueryParams, "categoryId">,
): Promise<Product[]> {
  return apiFetch<Product[]>(
    `/categories/${categoryId}/products`,
    params as Record<string, string | number | undefined>,
  );
}
