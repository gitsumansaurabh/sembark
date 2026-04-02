import { PageLayout } from "../components/layout/PageLayout";
import { ProductGrid } from "../features/products/components/ProductGrid";
import { ProductFilters } from "../features/products/components/ProductFilters";
import { ProductSort } from "../features/products/components/ProductSort";
import { useProducts } from "../features/products/hooks/useProducts";
import { useUrlState } from "../hooks/useUrlState";

export default function HomePage() {
  const { filters, toggleCategory, setSort, clearFilters } = useUrlState();
  const { products, isLoading, error } = useProducts(filters);

  const hasActiveFilters =
    filters.categoryIds.length > 0 || filters.sort !== null;

  return (
    <PageLayout>
      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-text">Products</h1>
          <p className="text-sm text-text-muted mt-0.5 hidden sm:block">
            Browse our collection of products
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <ProductFilters
            selectedIds={filters.categoryIds}
            onToggle={toggleCategory}
          />
          <ProductSort value={filters.sort} onChange={setSort} />
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-sm font-medium
                text-danger hover:bg-danger/5 transition-colors duration-200 cursor-pointer"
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
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
              <span className="hidden sm:inline">Clear</span>
            </button>
          )}
        </div>
      </div>

      {error ? (
        <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-danger/10 flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-8 w-8 text-danger"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
              />
            </svg>
          </div>
          <p className="text-lg font-medium text-text mb-1">
            Failed to load products
          </p>
          <p className="text-sm text-text-muted mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium
              hover:bg-primary-hover transition-colors cursor-pointer"
          >
            Try Again
          </button>
        </div>
      ) : (
        <ProductGrid products={products} isLoading={isLoading} />
      )}
    </PageLayout>
  );
}
