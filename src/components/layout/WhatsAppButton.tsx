import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { CLINIC } from '../../data/nav'

export function WhatsAppButton() {
  return (
    <motion.a
      href={CLINIC.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      // Pops in once the hero has finished its entrance, so it doesn't compete with it
      initial={{ opacity: 0, scale: 0.4, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 1.2 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className="fixed right-5 bottom-5 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/20 md:right-8 md:bottom-8"
    >
      <span aria-hidden className="absolute inset-0 animate-halo rounded-full bg-whatsapp" />
      <MessageCircle size={28} strokeWidth={2} className="relative" />
    </motion.a>
  )
}
