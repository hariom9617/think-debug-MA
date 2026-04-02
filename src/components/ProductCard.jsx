import { useApp } from "../context/AppContext";

export default function ProductCard({ product }) {
  const { cart, cartDispatch, wishlist, wishlistDispatch } = useApp();

  const cartItem = cart.find((i) => i.id === product.id);
  const inWishlist = wishlist.some((i) => i.id === product.id);

  function handleAdd() {
    cartDispatch({ type: "ADD", payload: product });
  }

  function handleRemove() {
    cartDispatch({ type: "REMOVE", payload: product.id });
  }

  function handleQty(delta) {
    const newQty = (cartItem?.qty || 0) + delta;
    cartDispatch({ type: "SET_QTY", payload: { id: product.id, qty: newQty } });
  }

  function handleWishlist() {
    wishlistDispatch({ type: "TOGGLE", payload: product });
  }

  return (
    <div className="product-card">
      <button
        className={`heart-btn${inWishlist ? " heart-active" : ""}`}
        onClick={handleWishlist}
        aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill={inWishlist ? "#e53935" : "none"}
        >
          <path
            d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
            stroke={inWishlist ? "#e53935" : "#ccc"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="card-img-wrap">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-img"
          loading="lazy"
        />
      </div>

      <div className="card-body">
        <h3 className="product-name">{product.title}</h3>
        <p className="product-price">From ${product.price}</p>

        {cartItem ? (
          <div className="cart-controls-wrap">
            <div className="cart-controls">
              <button
                className="ctrl-btn ctrl-remove"
                onClick={handleRemove}
                aria-label="Remove from cart"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <polyline
                    points="3 6 5 6 21 6"
                    stroke="#fff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"
                    stroke="#fff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 11v6M14 11v6"
                    stroke="#fff"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"
                    stroke="#fff"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <span className="ctrl-qty">{cartItem.qty}</span>
              <button
                className="ctrl-btn ctrl-add"
                onClick={() => handleQty(1)}
                aria-label="Increase quantity"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <line
                    x1="12"
                    y1="5"
                    x2="12"
                    y2="19"
                    stroke="#fff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="5"
                    y1="12"
                    x2="19"
                    y2="12"
                    stroke="#fff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
            <div className="added-text">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <polyline
                  points="20 6 9 17 4 12"
                  stroke="#00897b"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              &nbsp;Added To Cart
            </div>
          </div>
        ) : (
          <button className="add-to-cart-btn" onClick={handleAdd}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <polygon
                points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"
                fill="#fff"
              />
            </svg>
            ADD TO CART
          </button>
        )}
      </div>
    </div>
  );
}
