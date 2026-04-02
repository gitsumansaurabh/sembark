import { Grid } from "../../../components/ui/Grid";
import { ProductCardSkeleton } from "../../../components/ui/Skeleton";
import { ProductCard } from "./ProductCard";
import type { Product } from "../../../types";

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
}

export function ProductGrid({ products, isLoading }: ProductGridProps) {
  if (isLoading) {
    return (
      <Grid>
        {Array.from({ length: 8 }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </Grid>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-lg font-medium text-text-muted">No products found</p>
        <p className="text-sm text-text-muted mt-1">
          Try adjusting your filters
        </p>
      </div>
    );
  }

  return (
    <Grid>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </Grid>
  );
}
