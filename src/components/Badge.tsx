import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
  tone?: 'cyan' | 'lime' | 'pink' | 'violet'
}

export const Badge = ({ children, tone = 'cyan' }: BadgeProps) => (
  <span className={`badge badge-${tone}`}>{children}</span>
)
