import { lazy } from "react";
import { type RouteObject } from "react-router-dom";

const HomePage = lazy(() => import("./pages/HomePage"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));
const CartPage = lazy(() => import("./pages/CartPage"));

export const routes: RouteObject[] = [
  { index: true, element: <HomePage /> },
  { path: "product/:id/details", element: <ProductDetailPage /> },
  { path: "cart", element: <CartPage /> },
];
