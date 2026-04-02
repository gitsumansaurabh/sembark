import { useState, useEffect, useMemo, useRef } from "react";
import type { Product, ProductFilters, SortOption } from "../../../types";
import { getProducts } from "../../../services/api/products";

interface UseProductsReturn {
  products: Product[];
  isLoading: boolean;
  error: string | null;
}

export function useProducts(filters: ProductFilters): UseProductsReturn {
  const [rawProducts, setRawProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const categoryKey = filters.categoryIds.join(",");

  useEffect(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    let cancelled = false;

    async function fetchProducts() {
      setIsLoading(true);
      setError(null);

      try {
        let results: Product[];

        if (filters.categoryIds.length === 0) {
          results = await getProducts({ limit: 50 });
          console.log("Fetched all products", results);
        } else if (filters.categoryIds.length === 1) {
          results = await getProducts({
            categoryId: filters.categoryIds[0],
            limit: 50,
          });
        } else {
          const requests = filters.categoryIds.map((catId) =>
            getProducts({ categoryId: catId, limit: 50 }),
          );
          const arrays = await Promise.all(requests);
          results = arrays.flat();
        }

        if (!cancelled) {
          setRawProducts(results);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to fetch products",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryKey]);

  const products = useMemo(() => {
    if (!filters.sort) return rawProducts;

    return sortProducts(rawProducts, filters.sort);
  }, [rawProducts, filters.sort]);

  return { products, isLoading, error };
}

function sortProducts(products: Product[], sort: SortOption): Product[] {
  const sorted = [...products];
  switch (sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
  }
  return sorted;
}
