import { Code2, Cuboid, LayoutGrid, MonitorSmartphone, Route, WandSparkles } from 'lucide-react'
import { AnimatedPage } from '../components/AnimatedPage'
import { Badge } from '../components/Badge'
import { FeatureCard } from '../components/FeatureCard'

const techCards = [
  {
    icon: <Code2 size={22} />,
    title: 'React + TypeScript',
    text: 'Компонентная архитектура, строгие типы продуктов, переиспользуемые UI-блоки и чистая структура папок.',
  },
  {
    icon: <Route size={22} />,
    title: 'React Router',
    text: 'Отдельные страницы для landing, галереи, деталей, cinematic demo, сравнения и описания проекта.',
  },
  {
    icon: <Cuboid size={22} />,
    title: 'Three.js и R3F',
    text: 'Процедурные 3D-продукты, освещение, тени, materials, particles и интерактивные hotspots.',
  },
  {
    icon: <WandSparkles size={22} />,
    title: 'Framer Motion',
    text: 'Плавные переходы страниц, reveal-анимации, hover tilt, floating cards и мягкая динамика интерфейса.',
  },
  {
    icon: <MonitorSmartphone size={22} />,
    title: 'Responsive Design',
    text: 'Desktop-кинотеатр и мобильная touch-витрина с устойчивыми размерами и адаптивными сетками.',
  },
  {
    icon: <LayoutGrid size={22} />,
    title: 'UI-система',
    text: 'Темы, кнопки, badges, карточки, таблицы, specs и viewer собраны как независимые компоненты.',
  },
]

export const AboutPage = () => (
  <AnimatedPage className="page">
    <section className="about-hero">
      <Badge tone="violet">О проекте</Badge>
      <h1>Luxe360 — фронтенд-витрина нового поколения</h1>
      <p>
        Проект показывает, как обычную карточку товара можно превратить в интерактивный 3D-опыт: пользователь вращает
        продукт, изучает hotspots, переключает темы и сравнивает характеристики в едином интерфейсе.
      </p>
    </section>

    <section className="features-grid tech-grid">
      {techCards.map((card) => (
        <FeatureCard key={card.title} {...card} />
      ))}
    </section>

    <section className="interview-card glass-panel">
      <Badge tone="lime">Для собеседования</Badge>
      <h2>Короткое объяснение</h2>
      <p>
        Я разработал Luxe360 как портфолио-проект на React и TypeScript: в нем есть роутинг, адаптивная UI-система,
        темная и светлая темы с сохранением в LocalStorage, а главное — интерактивный 3D-viewer на Three.js. Пользователь
        может вращать procedural-модели товаров мышью или touch-жестом, менять масштаб, сбрасывать вид и открывать
        hotspots с дополнительной информацией.
      </p>
    </section>
  </AnimatedPage>
)
