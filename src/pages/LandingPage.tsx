import { motion } from 'framer-motion'
import { ArrowRight, Box, Layers3, MousePointer2, ScanLine, ShieldCheck, Sparkles } from 'lucide-react'
import { AnimatedPage } from '../components/AnimatedPage'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { FeatureCard } from '../components/FeatureCard'
import { ProductViewer360 } from '../components/ProductViewer360'
import { products } from '../data/products'
import { formatPrice } from '../utils/format'

const heroProduct = products[0]

const features = [
  {
    icon: <MousePointer2 size={22} />,
    title: 'Живое 360° управление',
    text: 'Плавное вращение, мягкая инерция и точный touch-контроль на мобильных устройствах.',
  },
  {
    icon: <Layers3 size={22} />,
    title: 'Процедурные 3D-модели',
    text: 'Каждый товар собран из геометрий Three.js, материалов, света и интерактивных точек.',
  },
  {
    icon: <ScanLine size={22} />,
    title: 'Hotspots на продукте',
    text: 'Пульсирующие метки раскрывают важные детали прямо поверх 3D-сцены.',
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Готово для портфолио',
    text: 'Роутинг, адаптивность, темизация, анимации и чистая компонентная архитектура.',
  },
]

export const LandingPage = () => (
  <AnimatedPage className="page">
    <section className="hero-section">
      <div className="hero-copy">
        <Badge tone="cyan">Новая форма digital-commerce</Badge>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.6 }}
        >
          Интерактивная витрина товаров в 360°
        </motion.h1>
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.6 }}
        >
          Изучайте продукты со всех сторон с плавным 3D-взаимодействием, современным дизайном и визуальными эффектами.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.55 }}
        >
          <Button to="/gallery" icon={<ArrowRight size={18} />}>
            Открыть витрину
          </Button>
          <Button to="/showcase" variant="ghost" icon={<Sparkles size={18} />}>
            Смотреть демо
          </Button>
        </motion.div>
      </div>

      <div className="hero-visual">
        <ProductViewer360 product={heroProduct} variant="hero" />
        <motion.div className="floating-card card-one" animate={{ y: [-8, 8, -8] }} transition={{ duration: 5.2, repeat: Infinity }}>
          <Box size={18} />
          <span>{heroProduct.name}</span>
          <strong>{formatPrice(heroProduct.price)}</strong>
        </motion.div>
        <motion.div className="floating-card card-two" animate={{ y: [8, -10, 8] }} transition={{ duration: 4.8, repeat: Infinity }}>
          <span>Поворот</span>
          <strong>360°</strong>
        </motion.div>
      </div>

      <div className="scroll-indicator">
        <span />
      </div>
    </section>

    <section className="section-block">
      <div className="section-heading">
        <Badge tone="violet">Премиальный опыт</Badge>
        <h2>Не магазин. Визуальная сцена для продукта.</h2>
      </div>
      <div className="features-grid">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  </AnimatedPage>
)
