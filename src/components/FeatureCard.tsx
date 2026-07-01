import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type FeatureCardProps = {
  icon: ReactNode
  title: string
  text: string
}

export const FeatureCard = ({ icon, title, text }: FeatureCardProps) => (
  <motion.article
    className="feature-card glass-panel"
    whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
    transition={{ type: 'spring', stiffness: 240, damping: 18 }}
  >
    <div className="feature-icon">{icon}</div>
    <h3>{title}</h3>
    <p>{text}</p>
  </motion.article>
)
