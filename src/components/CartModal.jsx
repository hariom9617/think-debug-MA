import { useApp } from '../context/AppContext'
import { useEffect } from 'react'

export default function CartModal({ onClose }) {
  const { cart, cartDispatch } = useApp()

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  useEffect(() => {
    const handleKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  function handleRemove(id) {
    cartDispatch({ type: 'REMOVE', payload: id })
  }

  function handleQty(id, delta, current) {
    const qty = current + delta
    cartDispatch({ type: 'SET_QTY', payload: { id, qty } })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-panel" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="#e85d04" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="3" y1="6" x2="21" y2="6" stroke="#e85d04" strokeWidth="2" strokeLinecap="round"/>
              <path d="M16 10a4 4 0 01-8 0" stroke="#e85d04" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            My Cart ({cart.reduce((s, i) => s + i.qty, 0)})
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="Close cart">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <line x1="18" y1="6" x2="6" y2="18" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="6" y1="6" x2="18" y2="18" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="#ddd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="3" y1="6" x2="21" y2="6" stroke="#ddd" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M16 10a4 4 0 01-8 0" stroke="#ddd" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <p>Your cart is empty</p>
            <button className="btn-continue" onClick={onClose}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.thumbnail} alt={item.title} className="cart-item-img" />
                  <div className="cart-item-info">
                    <h4 className="cart-item-name">{item.title}</h4>
                    <p className="cart-item-price">${item.price.toFixed(2)}</p>
                    <div className="cart-item-controls">
                      <button
                        className="item-qty-btn"
                        onClick={() => handleQty(item.id, -1, item.qty)}
                        aria-label="Decrease quantity"
                      >−</button>
                      <span className="item-qty-val">{item.qty}</span>
                      <button
                        className="item-qty-btn"
                        onClick={() => handleQty(item.id, 1, item.qty)}
                        aria-label="Increase quantity"
                      >+</button>
                    </div>
                  </div>
                  <div className="cart-item-right">
                    <span className="cart-item-total">${(item.price * item.qty).toFixed(2)}</span>
                    <button
                      className="remove-btn"
                      onClick={() => handleRemove(item.id)}
                      aria-label="Remove item"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <polyline points="3 6 5 6 21 6" stroke="#e53935" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" stroke="#e53935" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M10 11v6M14 11v6" stroke="#e53935" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" stroke="#e53935" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total</span>
                <span className="total-amount">${total.toFixed(2)}</span>
              </div>
              <button className="checkout-btn">Proceed to Checkout</button>
              <button className="btn-continue-sm" onClick={onClose}>Continue Shopping</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
