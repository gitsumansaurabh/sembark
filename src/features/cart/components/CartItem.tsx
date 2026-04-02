import { useCallback } from "react";
import { Button } from "../../../components/ui/Button";
import { useCart } from "../hooks/useCart";
import { formatCurrency } from "../../../utils/formatCurrency";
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

  const imageUrl = product.images[0]?.replace(/[\[\]"]/g, "") || "";

  return (
    <article className="flex gap-4 p-4 bg-surface rounded-xl border border-border">
      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-surface-alt">
        <img
          src={imageUrl}
          alt={product.title}
          className="h-full w-full object-contain p-2"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://placehold.co/96x96?text=No+Image";
          }}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between min-w-0">
        <div>
          <h3 className="font-medium text-text truncate">{product.title}</h3>
          <p className="text-sm text-text-muted mt-0.5">
            {product.category.name}
          </p>
        </div>
        <p className="font-semibold text-text">
          {formatCurrency(product.price)}
        </p>
      </div>

      <div className="flex flex-col items-end justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleRemove}
          aria-label={`Remove ${product.title} from cart`}
          className="text-text-muted hover:text-danger"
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
        </Button>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleDecrement}
            aria-label={`Decrease quantity of ${product.title}`}
          >
            −
          </Button>
          <span className="w-8 text-center text-sm font-medium tabular-nums">
            {quantity}
          </span>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleIncrement}
            aria-label={`Increase quantity of ${product.title}`}
          >
            +
          </Button>
        </div>
      </div>
    </article>
  );
}
