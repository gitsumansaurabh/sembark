import { useCallback } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { formatCurrency } from "../../../utils/formatCurrency";
import { getProductImages } from "../../../utils/imageUrl";
import type { CartItem as CartItemType } from "../types";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { removeItem, updateQuantity } = useCart();
  const { product, quantity } = item;

  const handleIncrement = useCallback(
    () => updateQuantity(product.id, quantity + 1),
    [updateQuantity, product.id, quantity],
  );

  const handleDecrement = useCallback(
    () => updateQuantity(product.id, quantity - 1),
    [updateQuantity, product.id, quantity],
  );

  const handleRemove = useCallback(
    () => removeItem(product.id),
    [removeItem, product.id],
  );

  const imageUrl = getProductImages(product.images, product.category.image)[0];

  return (
    <article
      className="flex gap-4 p-4 bg-surface rounded-2xl border border-border
        hover:shadow-md transition-all duration-300 group"
    >
      <Link
        to={`/product/${product.id}/details`}
        className="h-24 w-24 sm:h-28 sm:w-28 flex-shrink-0 overflow-hidden rounded-xl
          bg-gradient-to-br from-surface-alt to-surface"
      >
        <img
          src={imageUrl}
          alt={product.title}
          className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://placehold.co/96x96?text=No+Image";
          }}
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between min-w-0">
        <div>
          <Link
            to={`/product/${product.id}/details`}
            className="font-semibold text-text hover:text-primary transition-colors line-clamp-1"
          >
            {product.title}
          </Link>
          <p className="text-xs text-text-muted mt-0.5">
            {product.category.name}
          </p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <p className="font-bold text-text text-lg">
            {formatCurrency(product.price * quantity)}
          </p>
          <p className="text-xs text-text-muted">
            {formatCurrency(product.price)} each
          </p>
        </div>
      </div>

      <div className="flex flex-col items-end justify-between">
        <button
          onClick={handleRemove}
          className="p-1.5 rounded-lg text-text-muted hover:text-danger hover:bg-danger/5
            transition-colors duration-200 cursor-pointer"
          aria-label={`Remove ${product.title} from cart`}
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
        </button>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleDecrement}
            className="w-8 h-8 flex items-center justify-center rounded-lg border border-border
              text-text hover:bg-surface-alt hover:border-primary/30 transition-all duration-200
              cursor-pointer text-sm font-medium"
            aria-label={`Decrease quantity of ${product.title}`}
          >
            −
          </button>
          <span className="w-8 text-center text-sm font-semibold tabular-nums">
            {quantity}
          </span>
          <button
            onClick={handleIncrement}
            className="w-8 h-8 flex items-center justify-center rounded-lg border border-border
              text-text hover:bg-surface-alt hover:border-primary/30 transition-all duration-200
              cursor-pointer text-sm font-medium"
            aria-label={`Increase quantity of ${product.title}`}
          >
            +
          </button>
        </div>
      </div>
    </article>
  );
}
