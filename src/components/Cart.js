import React from "react";
import "./Cart.css";
import { useCart } from "./CartContext";

export default function Cart() {
  const { itemsArray, setQty, removeItem, totalPrice, clearCart } = useCart();

  if (itemsArray.length === 0) {
    return (
      <main className="cart">
        <h1>Your Cart</h1>
        <div className="cart-empty">
          <p>Your cart is empty. Add some products from the Home page.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="cart">
      <h1>Your Cart</h1>
      <div className="cart-list">
        <div className="cart-items">
          {itemsArray.map(item => (
            <div key={item.id} className="cart-row">
              <div>
                <div className="cart-title">{item.title}</div>
                <div className="cart-sub">₹{item.price.toLocaleString()} each</div>
              </div>

              <div className="cart-controls">
                <button onClick={() => setQty(item.id, item.qty - 1)}>-</button>
                <span className="qty">{item.qty}</span>
                <button onClick={() => setQty(item.id, item.qty + 1)}>+</button>
              </div>

              <div className="cart-price">₹{(item.price * item.qty).toLocaleString()}</div>

              <div>
                <button className="remove" onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-line">
            <span>Items</span>
            <span>{itemsArray.reduce((s, i) => s + i.qty, 0)}</span>
          </div>
          <div className="summary-line total">
            <span>Total</span>
            <span>₹{totalPrice.toLocaleString()}</span>
          </div>

          <button className="checkout" onClick={() => alert("Checkout flow not implemented.")}>
            Checkout
          </button>

          <button className="clear" onClick={clearCart}>Clear Cart</button>
        </aside>
      </div>
    </main>
  );
}
