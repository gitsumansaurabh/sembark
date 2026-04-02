import { PageLayout } from "../components/layout/PageLayout";
import { ProductGrid } from "../features/products/components/ProductGrid";
import { ProductFilters } from "../features/products/components/ProductFilters";
import { ProductSort } from "../features/products/components/ProductSort";
import { useProducts } from "../features/products/hooks/useProducts";
import { useUrlState } from "../hooks/useUrlState";
import { Button } from "../components/ui/Button";

export default function HomePage() {
  const { filters, toggleCategory, setSort, clearFilters } = useUrlState();
  const { products, isLoading, error } = useProducts(filters);

  const hasActiveFilters =
    filters.categoryIds.length > 0 || filters.sort !== null;

  return (
    <PageLayout>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-text">Products</h1>
          <p className="text-sm text-text-muted mt-1">
            Browse our collection of products
          </p>
        </div>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear all filters
          </Button>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-56 flex-shrink-0">
          <div className="lg:sticky lg:top-24 space-y-6">
            <ProductFilters
              selectedIds={filters.categoryIds}
              onToggle={toggleCategory}
            />
            <ProductSort value={filters.sort} onChange={setSort} />
          </div>
        </aside>

        <section className="flex-1" aria-label="Product listing">
          {error ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-lg font-medium text-danger mb-2">
                Failed to load products
              </p>
              <p className="text-sm text-text-muted mb-4">{error}</p>
              <Button
                variant="secondary"
                onClick={() => window.location.reload()}
              >
                Try Again
              </Button>
            </div>
          ) : (
            <ProductGrid products={products} isLoading={isLoading} />
          )}
        </section>
      </div>
    </PageLayout>
  );
}
