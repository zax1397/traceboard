import { useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import FilterBar from './components/FilterBar.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import { products } from './data/products.js'

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search])

  return (
    <div className="app">
      <Header />

      <section className="hero">
        <div className="hero-eyebrow">// new arrivals</div>
        <h1>Boards, switches, and caps built for the daily grind.</h1>
        <p>
          Hot-swap keyboards, factory-lubed switches, and dye-sub keycap sets —
          curated for people who care what their desk sounds like.
        </p>
      </section>

      <FilterBar
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        search={search}
        onSearchChange={setSearch}
      />

      <ProductGrid products={filtered} />

      <div className="footer">traceboard — demo store, no real checkout. Built with React only.</div>

      <CartDrawer />
    </div>
  )
}
