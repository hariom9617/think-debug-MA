import { useState, useEffect, useCallback } from 'react'
import ProductCard from './ProductCard'

const apiCache = {}

async function fetchProducts() {
  const url = 'https://dummyjson.com/products?limit=30'
  if (apiCache[url]) return apiCache[url]
  const res = await fetch(url)
  const data = await res.json()
  apiCache[url] = data.products
  return data.products
}

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

export default function ProductGrid({ search }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [sort, setSort] = useState('default')
  const [category, setCategory] = useState('all')

  const debouncedSearch = useDebounce(search, 300)

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(() => setError('Failed to load products. Please try again.'))
      .finally(() => setLoading(false))
  }, [])

  const categories = ['all', ...new Set(products.map(p => p.category))]

  const getFiltered = useCallback(() => {
    let list = [...products]

    if (category !== 'all') {
      list = list.filter(p => p.category === category)
    }

    if (debouncedSearch.trim()) {
      const q = debouncedSearch.trim().toLowerCase()
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q)
      )
    }

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'name-asc':
        list.sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'name-desc':
        list.sort((a, b) => b.title.localeCompare(a.title))
        break
      default:
        break
    }

    return list
  }, [products, debouncedSearch, sort, category])

  if (loading) {
    return (
      <div className="loading-wrap">
        <div className="spinner" />
        <p>Loading products...</p>
      </div>
    )
  }

  if (error) {
    return <div className="error-msg">{error}</div>
  }

  const filtered = getFiltered()
  const isSearching = debouncedSearch.trim() || sort !== 'default' || category !== 'all'
  const section1 = filtered.slice(0, 5)
  const section2 = filtered.slice(5, 9)

  return (
    <div className="products-wrapper">
      <div className="filter-bar">
        <div className="filter-bar-inner">

          {debouncedSearch.trim() && (
            <span className="results-count">{filtered.length} result{filtered.length !== 1 ? 's' : ''} for &quot;{debouncedSearch}&quot;</span>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="no-results">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="8" stroke="#ccc" strokeWidth="2"/>
            <path d="m21 21-4.35-4.35" stroke="#ccc" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <p>No products found.</p>
        </div>
      ) : isSearching ? (
        <div className="products-section">
          <div className="section-header">
            <h2 className="section-title">Search Results</h2>
            <div className="section-underline" />
          </div>
          <div className="products-row">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      ) : (
        <>
          {section1.length > 0 && (
            <div className="products-section">
              <div className="section-header">
                <h2 className="section-title">Special Products For You</h2>
                <div className="section-underline" />
                <p className="section-subtitle">Special Products For You</p>
              </div>
              <div className="products-row">
                {section1.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          )}

          {section2.length > 0 && (
            <div className="products-section">
              <div className="section-header">
                <h2 className="section-title">Special Products For You</h2>
                <div className="section-underline" />
                <p className="section-subtitle">Special Products For You</p>
              </div>
              <div className="products-row products-row-4">
                {section2.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
