import { createContext, useContext, useMemo, useReducer } from "react";
import PropTypes from "prop-types";
import { cartReducer, initialCartState } from "@/lib/cartReducer.js";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialCartState);

  const value = useMemo(
    () => ({
      items: state.items,
      addItem: (product, quantity = 1) =>
        dispatch({
          type: "ADD_ITEM",
          payload: { ...product, quantity },
        }),
      clearCart: () => dispatch({ type: "CLEAR_CART" }),
      totalCount: state.items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    [state.items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

CartProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
