import { useCallback, memo } from "react";
import { Select } from "../../../components/ui/Select";
import type { SortOption } from "../../../types";

const SORT_OPTIONS = [
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
];

interface ProductSortProps {
  value: SortOption | null;
  onChange: (sort: SortOption | null) => void;
}

export const ProductSort = memo(function ProductSort({
  value,
  onChange,
}: ProductSortProps) {
  const handleChange = useCallback(
    (val: string) => {
      onChange(val === "" ? null : (val as SortOption));
    },
    [onChange],
  );

  return (
    <Select
      label="Sort by"
      options={SORT_OPTIONS}
      placeholder="Default"
      value={value || ""}
      onChange={handleChange}
    />
  );
});
