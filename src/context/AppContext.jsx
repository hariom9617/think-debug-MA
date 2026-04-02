import { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext(null)

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find(i => i.id === action.payload.id)
      if (existing) {
        return state.map(i =>
          i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
        )
      }
      return [...state, { ...action.payload, qty: 1 }]
    }
    case 'REMOVE':
      return state.filter(i => i.id !== action.payload)
    case 'SET_QTY': {
      if (action.payload.qty < 1) return state.filter(i => i.id !== action.payload.id)
      return state.map(i =>
        i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i
      )
    }
    default:
      return state
  }
}

function wishlistReducer(state, action) {
  if (action.type === 'TOGGLE') {
    return state.some(i => i.id === action.payload.id)
      ? state.filter(i => i.id !== action.payload.id)
      : [...state, action.payload]
  }
  return state
}

function loadWishlist() {
  try {
    return JSON.parse(localStorage.getItem('ec_wishlist') || '[]')
  } catch {
    return []
  }
}

export function AppProvider({ children }) {
  const [cart, cartDispatch] = useReducer(cartReducer, [])
  const [wishlist, wishlistDispatch] = useReducer(wishlistReducer, loadWishlist())

  useEffect(() => {
    localStorage.setItem('ec_wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)
  const wishlistCount = wishlist.length

  return (
    <AppContext.Provider value={{ cart, cartDispatch, wishlist, wishlistDispatch, cartCount, wishlistCount }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
