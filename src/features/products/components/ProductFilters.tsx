import { useState, useRef, useEffect, useCallback, memo } from "react";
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
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  if (isLoading) {
    return <Skeleton className="h-9 w-9 sm:w-32 rounded-lg" />;
  }

  const selectedCount = selectedIds.length;

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium
          transition-all duration-200 cursor-pointer
          ${
            isOpen || selectedCount > 0
              ? "border-primary/50 bg-primary/5 text-primary shadow-sm"
              : "border-border bg-surface text-text-muted hover:border-primary/30 hover:text-text"
          }`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z"
          />
        </svg>
        <span className="hidden sm:inline">Categories</span>
        {selectedCount > 0 && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white px-1">
            {selectedCount}
          </span>
        )}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className={`hidden sm:block h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m19.5 8.25-7.5 7.5-7.5-7.5"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          className="absolute right-0 top-full mt-2 z-50
            w-56 sm:w-64 rounded-xl border border-border bg-surface shadow-lg
            animate-slide-down overflow-hidden"
        >
          <div className="p-3 border-b border-border">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">
              Filter by category
            </p>
          </div>
          <div className="max-h-[80vh] overflow-y-auto p-2">
            {categories.map((category) => (
              <CategoryOption
                key={category.id}
                id={category.id}
                name={category.name}
                checked={selectedIds.includes(category.id)}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
});

interface CategoryOptionProps {
  id: number;
  name: string;
  checked: boolean;
  onToggle: (id: number) => void;
}

const CategoryOption = memo(function CategoryOption({
  id,
  name,
  checked,
  onToggle,
}: CategoryOptionProps) {
  const handleChange = useCallback(() => onToggle(id), [onToggle, id]);

  return (
    <label
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors duration-150
        ${checked ? "bg-primary/5 text-primary" : "hover:bg-surface-alt text-text"}`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        className="h-4 w-4 rounded border-border text-primary focus:ring-primary/50 cursor-pointer"
      />
      <span className="text-sm font-medium">{name}</span>
    </label>
  );
});
