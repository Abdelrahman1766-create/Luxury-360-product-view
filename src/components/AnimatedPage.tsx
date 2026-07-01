import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type AnimatedPageProps = {
  children: ReactNode
  className?: string
}

export const AnimatedPage = ({ children, className }: AnimatedPageProps) => (
  <motion.main
    className={className}
    initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.main>
)
