import { motion } from 'framer-motion'
import { Cpu, Gauge, Orbit, Zap } from 'lucide-react'
import { useState } from 'react'
import type { CSSProperties } from 'react'
import { AnimatedPage } from '../components/AnimatedPage'
import { Badge } from '../components/Badge'
import { ProductViewer360 } from '../components/three/ProductViewer360'
import { products } from '../data/products'

const labels = [
  { icon: <Orbit size={18} />, title: '360° drag', text: 'Свободное вращение с инерцией' },
  { icon: <Zap size={18} />, title: 'Neon light', text: 'Реалистичный rim light и мягкое свечение' },
  { icon: <Cpu size={18} />, title: 'React Three Fiber', text: 'Изображение как texture внутри 3D-сцены' },
  { icon: <Gauge size={18} />, title: 'Responsive', text: 'Touch-ready интерфейс для мобильных' },
]

export const ShowcasePage = () => {
  const [selectedProductId, setSelectedProductId] = useState(products[0].id)
  const selectedProduct = products.find((product) => product.id === selectedProductId) ?? products[0]

  return (
    <AnimatedPage className="showcase-page">
      <section className="showcase-stage" style={{ '--product-accent': selectedProduct.accent } as CSSProperties}>
        <div className="showcase-copy">
          <Badge tone="pink">Университетская 3D-витрина</Badge>
          <h1>{selectedProduct.name}</h1>
          <p>{selectedProduct.description}</p>
          <span className="showcase-signature">Автор проекта: Эльмашад</span>
        </div>

        <ProductViewer360 product={selectedProduct} variant="fullscreen" />

        <div className="showcase-labels">
          {labels.map((label, index) => (
            <motion.article
              className="showcase-label glass-panel"
              key={label.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              {label.icon}
              <strong>{label.title}</strong>
              <span>{label.text}</span>
            </motion.article>
          ))}
        </div>

        <div className="showcase-picker glass-panel" aria-label="Выбор продукта для демо">
          {products.map((product) => (
            <button
              key={product.id}
              type="button"
              className={product.id === selectedProduct.id ? 'active' : ''}
              onClick={() => setSelectedProductId(product.id)}
            >
              <span style={{ background: product.accent }} />
              {product.name}
            </button>
          ))}
        </div>
      </section>
    </AnimatedPage>
  )
}
