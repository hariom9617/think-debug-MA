import { useState } from "react";
import { useApp } from "../context/AppContext";
import CartModal from "./CartModal";

export default function Header({ search, onSearch }) {
  const { cartCount, wishlistCount } = useApp();
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <img src="/logo.png" alt="Logo" className="logo-img" />
          </div>

          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for Products, Brands and More"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
            />
            <button className="search-btn" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="8" stroke="#fff" strokeWidth="2.2" />
                <path
                  d="m21 21-4.35-4.35"
                  stroke="#fff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="header-actions">
            <div className="action-item">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"
                  stroke="#555"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="7" r="4" stroke="#555" strokeWidth="2" />
              </svg>
              <span className="action-label">
                Tim&nbsp;
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  style={{ verticalAlign: "middle" }}
                >
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="#555"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>

            <div className="action-divider" />

            <div className="action-item">
              <div className="icon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
                    stroke="#555"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {wishlistCount > 0 && (
                  <span className="badge badge-red">{wishlistCount}</span>
                )}
              </div>
              <span className="action-label">Wishlist</span>
            </div>

            <div className="action-divider" />

            <div
              className="action-item clickable"
              onClick={() => setCartOpen(true)}
            >
              <div className="icon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"
                    stroke="#555"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="3"
                    y1="6"
                    x2="21"
                    y2="6"
                    stroke="#555"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M16 10a4 4 0 01-8 0"
                    stroke="#555"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                {cartCount > 0 && (
                  <span className="badge badge-orange">{cartCount}</span>
                )}
              </div>
              <span className="action-label">Cart</span>
            </div>
          </div>
        </div>
      </header>

      {cartOpen && <CartModal onClose={() => setCartOpen(false)} />}
    </>
  );
}
