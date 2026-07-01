import { AnimatePresence, motion } from 'framer-motion'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { AnimatedPage } from '../components/AnimatedPage'
import { Badge } from '../components/Badge'
import { ProductCard } from '../components/ProductCard'
import { categories, products } from '../data/products'

export const GalleryPage = () => {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('Все')

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'Все' || product.category === activeCategory
      const matchesQuery =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })
  }, [activeCategory, query])

  return (
    <AnimatedPage className="page">
      <section className="gallery-hero">
        <Badge tone="lime">360 Products Gallery</Badge>
        <h1>Витрина, где карточка ощущается как сцена</h1>
        <p>Выберите продукт, откройте 3D-просмотр и вращайте модель мышью или касанием.</p>
      </section>

      <section className="gallery-toolbar glass-panel">
        <label className="search-box">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск по товарам" />
        </label>
        <div className="filter-strip" aria-label="Фильтры категорий">
          <SlidersHorizontal size={18} />
          {categories.map((category) => (
            <button
              className={activeCategory === category ? 'active' : ''}
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <motion.section className="product-grid" layout>
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </AnimatePresence>
      </motion.section>
    </AnimatedPage>
  )
}
