import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { PageLayout } from "../components/layout/PageLayout";
import { Button } from "../components/ui/Button";
import { ProductDetailSkeleton } from "../components/ui/Skeleton";
import { useProduct } from "../features/products/hooks/useProduct";
import { useCart } from "../features/cart/hooks/useCart";
import { formatCurrency } from "../utils/formatCurrency";
import { getProductImages } from "../utils/imageUrl";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const productId = Number(id);

  const { product, isLoading, error } = useProduct(productId);
  const { addItem, getItemQuantity } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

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
          <p className="text-lg font-medium text-text mb-2">
            {error || "Product not found"}
          </p>
          <Link to="/" className="text-primary hover:underline text-sm mt-2">
            ← Back to products
          </Link>
        </div>
      </PageLayout>
    );
  }

  const images = getProductImages(product.images, product.category.image);

  const handleAddToCart = () => {
    addItem(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  return (
    <PageLayout>
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-medium text-text-muted
          hover:text-text transition-colors mb-8 cursor-pointer group"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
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

      <article className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 animate-fade-in-up">
        {/* Image Gallery */}
        <div className="space-y-3">
          <div className="aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-surface-alt to-surface border border-border relative group">
            <img
              key={selectedImage}
              src={images[selectedImage]}
              alt={product.title}
              className="h-full w-full object-contain p-8 animate-fade-in transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://placehold.co/600x600?text=No+Image";
              }}
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2
                    transition-all duration-200 cursor-pointer
                    ${
                      i === selectedImage
                        ? "border-primary shadow-md ring-2 ring-primary/20"
                        : "border-border hover:border-primary/40 opacity-70 hover:opacity-100"
                    }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} ${i + 1}`}
                    className="h-full w-full object-contain p-1"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://placehold.co/80x80?text=No+Image";
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center py-2">
          <span className="inline-block self-start text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full mb-4">
            {product.category.name}
          </span>

          <h1 className="text-2xl lg:text-3xl font-bold text-text mb-2">
            {product.title}
          </h1>

          <p className="text-xs text-text-muted mb-4">
            Product ID: {product.id} · Slug: {product.slug}
          </p>

          <p className="text-3xl lg:text-4xl font-bold text-primary mb-6">
            {formatCurrency(product.price)}
          </p>

          <div className="mb-8">
            <h2 className="text-sm font-semibold text-text mb-2">
              Description
            </h2>
            <p className="text-text-muted leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Button
              size="lg"
              onClick={handleAddToCart}
              className={`min-w-[160px] transition-all duration-300 ${
                addedToCart ? "!bg-success !shadow-lg" : ""
              }`}
            >
              {addedToCart ? (
                <span className="inline-flex items-center gap-2 animate-scale-in">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m4.5 12.75 6 6 9-13.5"
                    />
                  </svg>
                  Added!
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                    />
                  </svg>
                  Add to Cart
                </span>
              )}
            </Button>
            {quantityInCart > 0 && (
              <span className="text-sm text-text-muted animate-fade-in">
                <span className="font-semibold text-primary">
                  {quantityInCart}
                </span>{" "}
                already in cart
              </span>
            )}
          </div>
        </div>
      </article>
    </PageLayout>
  );
}
