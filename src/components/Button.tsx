import { motion } from 'framer-motion'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import type { LinkProps } from 'react-router-dom'
import { Link } from 'react-router-dom'

type SharedButtonProps = {
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'soft'
  icon?: ReactNode
  className?: string
}

type ButtonAsButton = SharedButtonProps & ButtonHTMLAttributes<HTMLButtonElement> & { to?: never }
type ButtonAsLink = SharedButtonProps & LinkProps & { to: string }
type ButtonProps = ButtonAsButton | ButtonAsLink

export const Button = ({ children, variant = 'primary', icon, className = '', ...props }: ButtonProps) => {
  const content = (
    <>
      {icon}
      <span>{children}</span>
    </>
  )
  const classes = `button button-${variant} magnetic ${className}`.trim()

  if ('to' in props && props.to) {
    return (
      <motion.div whileHover={{ y: -2, scale: 1.015 }} whileTap={{ scale: 0.98 }}>
        <Link className={classes} {...props}>
          {content}
        </Link>
      </motion.div>
    )
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>

  return (
    <motion.div whileHover={{ y: -2, scale: 1.015 }} whileTap={{ scale: 0.98 }}>
      <button className={classes} {...buttonProps} type={buttonProps.type ?? 'button'}>
        {content}
      </button>
    </motion.div>
  )
}
