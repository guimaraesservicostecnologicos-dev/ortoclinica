import type { Variants } from 'framer-motion'

/** Shared easing: a fast start that settles gently — reads as calm, not bouncy. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const

/** Horizontal entrance by default: inside x-scrollers a vertical offset would be clipped. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE_OUT } },
}

export const staggerItemUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
}

/** Photo frame "unveils" from the bottom; pair with `imageSettle` on the image inside. */
export const imageUnveil: Variants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  visible: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1, ease: EASE_OUT } },
}

export const imageSettle: Variants = {
  hidden: { scale: 1.18 },
  visible: { scale: 1, transition: { duration: 1.4, ease: EASE_OUT } },
}
