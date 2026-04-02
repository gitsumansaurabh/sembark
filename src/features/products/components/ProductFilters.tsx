import { useCallback, memo } from "react";
import { useCategories } from "../hooks/useCategories";
import { Skeleton } from "../../../components/ui/Skeleton";

interface ProductFiltersProps {
  selectedIds: number[];
  onToggle: (categoryId: number) => void;
}

export const ProductFilters = memo(function ProductFilters({
  selectedIds,
  onToggle,
}: ProductFiltersProps) {
  const { categories, isLoading } = useCategories();

  if (isLoading) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-4 w-20" />
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="h-6 w-32" />
        ))}
      </div>
    );
  }

  return (
    <fieldset>
      <legend className="text-sm font-semibold text-text mb-3">
        Categories
      </legend>
      <div className="space-y-2">
        {categories.map((category) => (
          <CategoryCheckbox
            key={category.id}
            id={category.id}
            name={category.name}
            checked={selectedIds.includes(category.id)}
            onToggle={onToggle}
          />
        ))}
      </div>
    </fieldset>
  );
});

interface CategoryCheckboxProps {
  id: number;
  name: string;
  checked: boolean;
  onToggle: (categoryId: number) => void;
}

const CategoryCheckbox = memo(function CategoryCheckbox({
  id,
  name,
  checked,
  onToggle,
}: CategoryCheckboxProps) {
  const handleChange = useCallback(() => onToggle(id), [onToggle, id]);

  return (
    <label className="flex items-center gap-2 cursor-pointer group">
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        className="h-4 w-4 rounded border-border text-primary focus:ring-primary cursor-pointer"
      />
      <span className="text-sm text-text-muted group-hover:text-text transition-colors">
        {name}
      </span>
    </label>
  );
});
