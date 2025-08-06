import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import { useCart } from "./CartContext";

export default function Navbar() {
  const location = useLocation();
  const { totalItems } = useCart();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="logo">MyShop</div>
        <nav className="nav-links">
          <Link className={location.pathname === "/" ? "active" : ""} to="/">Home</Link>
          <Link className={location.pathname === "/cart" ? "active" : ""} to="/cart">
            Cart
            <span className="cart-badge">{totalItems}</span>
          </Link>
          <Link className={location.pathname === "/login" ? "active" : ""} to="/login">Login</Link>
          <Link className={location.pathname === "/signup" ? "active" : ""} to="/signup">Sign Up</Link>
        </nav>
      </div>
    </header>
  );
}
