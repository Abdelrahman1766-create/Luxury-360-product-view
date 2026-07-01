import { motion } from 'framer-motion'
import { ArrowLeftRight } from 'lucide-react'
import { useState } from 'react'
import { AnimatedPage } from '../components/AnimatedPage'
import { Badge } from '../components/Badge'
import { ComparisonTable } from '../components/ComparisonTable'
import { ProductViewer360 } from '../components/ProductViewer360'
import { products } from '../data/products'
import { formatPrice } from '../utils/format'

export const ComparisonPage = () => {
  const [leftId, setLeftId] = useState(products[0].id)
  const [rightId, setRightId] = useState(products[1].id)
  const leftProduct = products.find((product) => product.id === leftId) ?? products[0]
  const rightProduct = products.find((product) => product.id === rightId) ?? products[1]

  return (
    <AnimatedPage className="page">
      <section className="gallery-hero">
        <Badge tone="cyan">Сравнение</Badge>
        <h1>Сравните два продукта в одном премиальном интерфейсе</h1>
        <p>Выберите товары, оцените характеристики и быстро поймите, какой продукт подходит лучше.</p>
      </section>

      <section className="compare-selectors">
        <ProductCompareCard productId={leftId} onChange={setLeftId} />
        <div className="compare-icon">
          <ArrowLeftRight size={24} />
        </div>
        <ProductCompareCard productId={rightId} onChange={setRightId} />
      </section>

      <ComparisonTable left={leftProduct} right={rightProduct} />
    </AnimatedPage>
  )
}

type ProductCompareCardProps = {
  productId: string
  onChange: (id: string) => void
}

const ProductCompareCard = ({ productId, onChange }: ProductCompareCardProps) => {
  const product = products.find((item) => item.id === productId) ?? products[0]

  return (
    <motion.article className="compare-card glass-panel" whileHover={{ y: -6 }}>
      <ProductViewer360 product={product} variant="mini" showHotspots={false} />
      <select value={productId} onChange={(event) => onChange(event.target.value)} aria-label="Выберите продукт">
        {products.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>
      <strong>{formatPrice(product.price)}</strong>
    </motion.article>
  )
}
