import { useParams, useNavigate, Link } from "react-router-dom";
import { PageLayout } from "../components/layout/PageLayout";
import { Button } from "../components/ui/Button";
import { ProductDetailSkeleton } from "../components/ui/Skeleton";
import { useProduct } from "../features/products/hooks/useProduct";
import { useCart } from "../features/cart/hooks/useCart";
import { formatCurrency } from "../utils/formatCurrency";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const productId = Number(id);

  const { product, isLoading, error } = useProduct(productId);
  const { addItem, getItemQuantity } = useCart();

  const quantityInCart = product ? getItemQuantity(product.id) : 0;

  if (isLoading) {
    return (
      <PageLayout>
        <ProductDetailSkeleton />
      </PageLayout>
    );
  }

  if (error || !product) {
    return (
      <PageLayout>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <p className="text-lg font-medium text-danger mb-2">
            {error || "Product not found"}
          </p>
          <Link to="/" className="text-primary hover:underline text-sm mt-2">
            ← Back to products
          </Link>
        </div>
      </PageLayout>
    );
  }

  const imageUrl = product.images[0]?.replace(/[\[\]"]/g, "") || "";

  return (
    <PageLayout>
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-text transition-colors mb-6 cursor-pointer"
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
            d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
          />
        </svg>
        Back
      </button>

      <article className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <div className="aspect-square overflow-hidden rounded-xl bg-surface border border-border">
          <img
            src={imageUrl}
            alt={product.title}
            className="h-full w-full object-contain p-8"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://placehold.co/600x600?text=No+Image";
            }}
          />
        </div>

        <div className="flex flex-col justify-center py-2">
          <span className="inline-block self-start text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full mb-4">
            {product.category.name}
          </span>

          <h1 className="text-2xl lg:text-3xl font-bold text-text mb-3">
            {product.title}
          </h1>

          <p className="text-3xl font-bold text-text mb-6">
            {formatCurrency(product.price)}
          </p>

          <p className="text-text-muted leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="flex items-center gap-4">
            <Button size="lg" onClick={() => addItem(product)}>
              Add to Cart
            </Button>
            {quantityInCart > 0 && (
              <span className="text-sm text-text-muted">
                {quantityInCart} in cart
              </span>
            )}
          </div>
        </div>
      </article>
    </PageLayout>
  );
}
