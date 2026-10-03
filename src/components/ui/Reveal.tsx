import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE_OUT } from '../../lib/motion'

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  )
}

const staggerParent: Variants = {
  hidden: {},
  visible: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
}

/**
 * Reveals its <StaggerItem> children one after another once the group scrolls
 * into view. The whole group triggers together, so items that start off-screen
 * inside a horizontal scroller still animate in and never get stuck hidden.
 */
export function Stagger({
  children,
  className,
  stagger = 0.1,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  stagger?: number
  as?: 'div' | 'ul'
}) {
  const Component = as === 'ul' ? motion.ul : motion.div
  return (
    <Component
      className={className}
      variants={staggerParent}
      custom={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </Component>
  )
}
