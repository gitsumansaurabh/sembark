import { useCart } from "../hooks/useCart";
import { formatCurrency } from "../../../utils/formatCurrency";

export function CartSummary() {
  const { totalItems, totalPrice } = useCart();

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <h2 className="text-lg font-bold text-text mb-5">Order Summary</h2>
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-text-muted">Subtotal ({totalItems} items)</span>
          <span className="font-medium">{formatCurrency(totalPrice)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-muted">Shipping</span>
          <span className="font-medium text-success">Free</span>
        </div>
        <div className="border-t border-border pt-4 flex justify-between items-baseline">
          <span className="font-bold text-text">Total</span>
          <span className="font-bold text-2xl text-primary">
            {formatCurrency(totalPrice)}
          </span>
        </div>
      </div>
      <button
        className="w-full mt-6 py-3 rounded-xl bg-primary text-white font-semibold
          hover:bg-primary-hover transition-all duration-200 active:scale-[0.98]
          shadow-sm hover:shadow-md cursor-pointer"
      >
        Checkout
      </button>
    </div>
  );
}
