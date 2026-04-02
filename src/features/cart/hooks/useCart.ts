import { useContext, useMemo, useCallback } from "react";
import { CartContext } from "../context/CartContext";
import type { Product } from "../../../types";

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  const { state, dispatch } = context;

  const totalItems = useMemo(
    () => state.items.reduce((sum, item) => sum + item.quantity, 0),
    [state.items],
  );

  const totalPrice = useMemo(
    () =>
      state.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
      ),
    [state.items],
  );

  const addItem = useCallback(
    (product: Product) => dispatch({ type: "ADD_ITEM", product }),
    [dispatch],
  );

  const removeItem = useCallback(
    (productId: number) => dispatch({ type: "REMOVE_ITEM", productId }),
    [dispatch],
  );

  const updateQuantity = useCallback(
    (productId: number, quantity: number) =>
      dispatch({ type: "UPDATE_QUANTITY", productId, quantity }),
    [dispatch],
  );

  const clearCart = useCallback(
    () => dispatch({ type: "CLEAR_CART" }),
    [dispatch],
  );

  const getItemQuantity = useCallback(
    (productId: number) =>
      state.items.find((item) => item.product.id === productId)?.quantity ?? 0,
    [state.items],
  );

  return {
    items: state.items,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getItemQuantity,
  };
}
