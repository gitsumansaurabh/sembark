import { Link } from "react-router-dom";
import { PageLayout } from "../components/layout/PageLayout";
import { CartItem } from "../features/cart/components/CartItem";
import { CartSummary } from "../features/cart/components/CartSummary";
import { useCart } from "../features/cart/hooks/useCart";
import { Button } from "../components/ui/Button";

export default function CartPage() {
  const { items, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <PageLayout>
        <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in-up">
          <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1}
              stroke="currentColor"
              className="h-12 w-12 text-primary/40"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-text mb-2">
            Your cart is empty
          </h1>
          <p className="text-text-muted mb-8 max-w-sm">
            Looks like you haven't added anything yet. Browse our products to
            find something you love.
          </p>
          <Link to="/">
            <Button size="lg">Continue Shopping</Button>
          </Link>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-text">Shopping Cart</h1>
          <p className="text-sm text-text-muted mt-0.5">
            {items.length} {items.length === 1 ? "item" : "items"} in your cart
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearCart}
          className="text-danger hover:text-danger-hover"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-4 w-4 mr-1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
            />
          </svg>
          Clear Cart
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 space-y-4" aria-label="Cart items">
          {items.map((item, index) => (
            <div
              key={item.product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <CartItem item={item} />
            </div>
          ))}
        </section>

        <aside>
          <div
            className="lg:sticky lg:top-24 animate-fade-in-up"
            style={{ animationDelay: "200ms" }}
          >
            <CartSummary />
            <Link to="/" className="block mt-4">
              <Button variant="secondary" className="w-full">
                ← Continue Shopping
              </Button>
            </Link>
          </div>
        </aside>
      </div>
    </PageLayout>
  );
}
