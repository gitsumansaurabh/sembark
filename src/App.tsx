import { Suspense } from "react";
import { BrowserRouter, useRoutes } from "react-router-dom";
import { routes } from "./router";
import { CartProvider } from "./features/cart/context/CartContext";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Navbar } from "./components/layout/Navbar";
import { Skeleton } from "./components/ui/Skeleton";

function AppRoutes() {
  return useRoutes(routes);
}

function PageFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-square" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <ErrorBoundary>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <Suspense fallback={<PageFallback />}>
              <AppRoutes />
            </Suspense>
          </div>
        </ErrorBoundary>
      </CartProvider>
    </BrowserRouter>
  );
}
