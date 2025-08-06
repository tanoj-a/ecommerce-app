import React, { createContext, useContext, useReducer } from "react";

// Cart state shape:
// {
//   items: {
//     [productId]: { id, title, price, qty }
//   }
// }

const CartContext = createContext();

const initialState = { items: {} };

function reducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, qty = 1 } = action.payload;
      const existing = state.items[product.id];
      const newQty = existing ? existing.qty + qty : qty;
      return {
        ...state,
        items: {
          ...state.items,
          [product.id]: { ...product, qty: newQty },
        },
      };
    }
    case "REMOVE_ITEM": {
      const id = action.payload.id;
      const next = { ...state.items };
      delete next[id];
      return { ...state, items: next };
    }
    case "SET_QTY": {
      const { id, qty } = action.payload;
      if (qty <= 0) {
        const next = { ...state.items };
        delete next[id];
        return { ...state, items: next };
      }
      return {
        ...state,
        items: {
          ...state.items,
          [id]: { ...state.items[id], qty },
        },
      };
    }
    case "CLEAR_CART":
      return initialState;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addItem = (product, qty) =>
    dispatch({ type: "ADD_ITEM", payload: { product, qty } });

  const removeItem = (id) => dispatch({ type: "REMOVE_ITEM", payload: { id } });

  const setQty = (id, qty) => dispatch({ type: "SET_QTY", payload: { id, qty } });

  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const itemsArray = Object.values(state.items);
  const totalItems = itemsArray.reduce((s, it) => s + it.qty, 0);
  const totalPrice = itemsArray.reduce((s, it) => s + it.qty * it.price, 0);

  return (
    <CartContext.Provider
      value={{ state, addItem, removeItem, setQty, clearCart, itemsArray, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
