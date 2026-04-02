import { useState } from 'react'
import { AppProvider } from './context/AppContext'
import Header from './components/Header'
import Slider from './components/Slider'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [search, setSearch] = useState('')

  return (
    <AppProvider>
      <Header search={search} onSearch={setSearch} />
      <main>
        <Slider />
        <ProductGrid search={search} />
      </main>
      <Footer />
    </AppProvider>
  )
}

export default App
