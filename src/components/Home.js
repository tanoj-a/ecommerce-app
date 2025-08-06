import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";

const products = [
  { id: 1, title: "Headphones", subtitle: "Wireless Bluetooth", color: "red", price: 899 },
  { id: 2, title: "Smartwatch", subtitle: "Smartwatch with", color: "green", price: 2499 },
  { id: 3, title: "PowerBank", subtitle: "Portable Power", color: "blue", price: 1099 },
  { id: 4, title: "Laptop", subtitle: "High Performance", color: "purple", price: 55999 },
  { id: 5, title: "Camera", subtitle: "Capture Memories", color: "orange", price: 28999 },
  { id: 6, title: "Tablet", subtitle: "Portable & Powerful", color: "teal", price: 14999 },
  { id: 7, title: "Speaker", subtitle: "360° Surround Sound", color: "pink", price: 3999 },
  { id: 8, title: "Keyboard", subtitle: "Mechanical RGB", color: "yellow", price: 2499 },
  { id: 9, title: "Mouse", subtitle: "Wireless Ergonomic", color: "brown", price: 1299 },
  { id: 10, title: "Monitor", subtitle: "4K Ultra HD", color: "cyan", price: 22999 },
];

export default function Home() {
  const navigate = useNavigate();
  const { addItem } = useCart();

  function handleAddAndGo(product) {
    addItem(product, 1);
    navigate("/cart");
  }

  return (
    <main className="home">
      <section className="hero">
        <h1 className="hero-title">Our Products</h1>
      </section>

      <section className="product-grid">
        {products.map((p) => (
          <article
            key={p.id}
            className={`product-card ${p.color}`}
            // optional: clicking anywhere on the card adds and navigates
            onClick={() => handleAddAndGo(p)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === "Enter") handleAddAndGo(p); }}
          >
            <div className="card-inner">
              <h2 className="card-title">{p.title}</h2>
              <p className="card-sub">{p.subtitle}</p>
              <div className="card-footer">
                <strong>₹{p.price.toLocaleString()}</strong>
                <button
                  className="add-btn"
                  onClick={(e) => { e.stopPropagation(); handleAddAndGo(p); }}
                >
                  Add & View Cart
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
