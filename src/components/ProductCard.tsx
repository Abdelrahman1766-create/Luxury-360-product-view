import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { CSSProperties, MouseEvent } from 'react'
import { Button } from './Button'
import { ProductViewer360 } from './three/ProductViewer360'
import { formatPrice } from '../utils/format'
import type { Product } from '../types/product'

type ProductCardProps = {
  product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 180, damping: 18 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 180, damping: 18 })

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left) / rect.width - 0.5)
    y.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetTilt = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.article
      className="product-card"
      style={{ rotateX, rotateY, '--product-accent': product.accent } as CSSProperties}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.96 }}
      transition={{ duration: 0.35 }}
    >
      <div className="product-card-media">
        <ProductViewer360 product={product} variant="mini" showHotspots={false} />
      </div>
      <div className="product-card-body">
        <span>{product.category}</span>
        <h3>{product.name}</h3>
        <p>{formatPrice(product.price)}</p>
        <Button to={`/product/${product.id}`} variant="soft" icon={<ArrowUpRight size={17} />}>
          Смотреть в 360°
        </Button>
      </div>
    </motion.article>
  )
}
