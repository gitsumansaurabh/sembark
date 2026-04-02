import { useSearchParams } from "react-router-dom";
import { useCallback, useMemo } from "react";
import type { ProductFilters, SortOption } from "../types";

const CATEGORY_PARAM = "category";
const SORT_PARAM = "sort";

const VALID_SORTS: SortOption[] = ["price-asc", "price-desc"];

function isValidSort(value: string): value is SortOption {
  return VALID_SORTS.includes(value as SortOption);
}

export function useUrlState() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: ProductFilters = useMemo(() => {
    const categoryRaw = searchParams.get(CATEGORY_PARAM) || "";
    const categoryIds = categoryRaw
      .split(",")
      .map(Number)
      .filter((n) => !isNaN(n) && n > 0);

    const sortRaw = searchParams.get(SORT_PARAM) || "";
    const sort = isValidSort(sortRaw) ? sortRaw : null;

    return { categoryIds, sort };
  }, [searchParams]);

  const toggleCategory = useCallback(
    (categoryId: number) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        const current = (next.get(CATEGORY_PARAM) || "")
          .split(",")
          .map(Number)
          .filter((n) => !isNaN(n) && n > 0);

        const index = current.indexOf(categoryId);
        if (index >= 0) {
          current.splice(index, 1);
        } else {
          current.push(categoryId);
        }

        if (current.length > 0) {
          next.set(CATEGORY_PARAM, current.join(","));
        } else {
          next.delete(CATEGORY_PARAM);
        }
        return next;
      });
    },
    [setSearchParams],
  );

  const setSort = useCallback(
    (sort: SortOption | null) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (sort) {
          next.set(SORT_PARAM, sort);
        } else {
          next.delete(SORT_PARAM);
        }
        return next;
      });
    },
    [setSearchParams],
  );

  const clearFilters = useCallback(() => {
    setSearchParams({});
  }, [setSearchParams]);

  return { filters, toggleCategory, setSort, clearFilters };
}
