import { useCart } from "../hooks/useCart";
import { formatCurrency } from "../../../utils/formatCurrency";

export function CartSummary() {
  const { totalItems, totalPrice } = useCart();

  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <h2 className="text-lg font-semibold text-text mb-4">Order Summary</h2>
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-text-muted">Items</span>
          <span className="font-medium">{totalItems}</span>
        </div>
        <div className="border-t border-border pt-3 flex justify-between">
          <span className="font-semibold">Total</span>
          <span className="font-bold text-lg">
            {formatCurrency(totalPrice)}
          </span>
        </div>
      </div>
    </div>
  );
}
