import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, ShoppingBag, Sparkles } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { AnimatedPage } from '../components/AnimatedPage'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { ProductCard } from '../components/ProductCard'
import { ProductSpecs } from '../components/ProductSpecs'
import { ProductViewer360 } from '../components/three/ProductViewer360'
import { getProductById, products } from '../data/products'
import { formatPrice } from '../utils/format'

export const ProductDetailsPage = () => {
  const { id } = useParams()
  const product = getProductById(id)

  if (!product) {
    return <Navigate to="/gallery" replace />
  }

  const relatedProducts = products.filter((item) => item.id !== product.id).slice(0, 3)

  return (
    <AnimatedPage className="page">
      <Link className="back-link" to="/gallery">
        <ArrowLeft size={17} />
        Вернуться в галерею
      </Link>

      <section className="details-layout">
        <div className="details-viewer">
          <ProductViewer360 product={product} />
        </div>
        <motion.div
          className="details-info"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55 }}
        >
          <Badge tone="pink">{product.category}</Badge>
          <h1>{product.name}</h1>
          <p className="details-description">{product.description}</p>
          <strong className="details-price">{formatPrice(product.price)}</strong>

          <div className="color-selector" aria-label="Выбор цвета">
            {product.colors.map((color) => (
              <button key={color.name} type="button" title={color.name} style={{ background: color.value }}>
                <span>{color.name}</span>
              </button>
            ))}
          </div>

          <div className="details-actions">
            <Button icon={<ShoppingBag size={18} />}>Добавить в подборку</Button>
            <Button to="/showcase" variant="ghost" icon={<Sparkles size={18} />}>
              Открыть 3D демо
            </Button>
          </div>

          <div className="feature-list">
            {product.features.map((feature) => (
              <span key={feature}>
                <CheckCircle2 size={17} />
                {feature}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="section-block details-specs">
        <div className="section-heading">
          <Badge tone="cyan">Характеристики</Badge>
          <h2>Техническая карточка продукта</h2>
        </div>
        <ProductSpecs product={product} />
      </section>

      <section className="section-block">
        <div className="section-heading">
          <Badge tone="lime">Еще в галерее</Badge>
          <h2>Похожие продукты</h2>
        </div>
        <div className="product-grid compact">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </AnimatedPage>
  )
}
