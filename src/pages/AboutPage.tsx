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
    text: 'Отдельные страницы для главной, галереи, деталей, 3D demo, сравнения и описания проекта.',
  },
  {
    icon: <Cuboid size={22} />,
    title: 'Three.js и R3F',
    text: '3D-продукты, texture mapping, освещение, тени, particles, отражения и интерактивные hotspots.',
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
    text: 'Темы, кнопки, badges, карточки, таблицы, характеристики и viewer собраны как независимые компоненты.',
  },
]

export const AboutPage = () => (
  <AnimatedPage className="page">
    <section className="about-hero">
      <Badge tone="violet">О проекте</Badge>
      <h1>Luxe360 — университетская 3D-витрина нового поколения</h1>
      <p>
        Проект разработан Эльмашадом как премиальная frontend-витрина: пользователь вращает продукт в 360°,
        изучает hotspots, переключает темы и взаимодействует с KAI-брендингом в едином футуристичном интерфейсе.
      </p>
      <p className="creator-inline">Автор проекта: Эльмашад</p>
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
        Я разработал Luxe360 как портфолио-проект на React и TypeScript. В нем есть React Router, адаптивная UI-система,
        темная и светлая темы с сохранением в LocalStorage, а главный акцент сделан на интерактивный 3D-viewer на
        React Three Fiber. Изображение iPhone аккуратно обрезается и используется как texture на тонком премиальном
        3D-корпусе, а бренд KAI и подпись автора Эльмашада представлены как отдельные 3D-элементы.
      </p>
    </section>
  </AnimatedPage>
)
