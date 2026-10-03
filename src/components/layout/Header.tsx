import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { CLINIC, NAV_LINKS } from '../../data/nav'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'
import { EASE_OUT } from '../../lib/motion'
import logo from '../../assets/brand/logo.png'

const SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1))

/** Highlights whichever section is crossing the middle of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState(SECTION_IDS[0])

  useEffect(() => {
    // The tall top/bottom insets leave a thin band across the middle of the
    // screen, so only one section counts as intersecting at any scroll position.
    const observer = new IntersectionObserver(
      (entries) => {
        const onScreen = entries.filter((entry) => entry.isIntersecting)
        if (!onScreen.length) return
        const highest = onScreen.reduce((a, b) =>
          a.boundingClientRect.top <= b.boundingClientRect.top ? a : b,
        )
        setActive(highest.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return active
}

/** True once the page has left the very top, so the header can lift off it. */
function useScrolled(threshold = 8) {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > threshold))
  return scrolled
}

export function Header() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const scrolled = useScrolled()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 bg-white/90 backdrop-blur-md transition-shadow duration-300',
        (scrolled || open) && 'shadow-[0_1px_0_rgba(16,24,38,0.06),0_8px_24px_-12px_rgba(16,24,38,0.18)]',
      )}
    >
      {/* px matches the hero wrapper below, so the logo and the CTA line up
          with the left/right edges of the hero card */}
      {/* Fixed height (--header-h) so the hero below can subtract it from 100dvh */}
      <div className="flex h-[var(--header-h)] items-center justify-between gap-6 px-8 md:px-12">
        <Link to="/" className="flex" onClick={() => setOpen(false)}>
          <img
            src={logo}
            alt={`${CLINIC.name} — ${CLINIC.tagline}`}
            className="h-10 w-auto md:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'relative py-1 text-[15px] whitespace-nowrap text-ink/55 transition-colors hover:text-primary',
                  isActive && 'font-medium text-primary',
                )}
              >
                {link.label}
                {/* One shared underline that glides between links as sections change */}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center justify-end">
          <Button
            href="#contato"
            variant="outline"
            shape="pill"
            className="hidden px-7 py-2.5 font-medium lg:inline-flex"
          >
            Fale Conosco
          </Button>

          <button
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="cursor-pointer rounded-full p-2 text-primary-dark transition-transform active:scale-90 lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'open'}
                className="block"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                {open ? <X size={24} /> : <Menu size={24} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="overflow-hidden border-t border-black/5 bg-white lg:hidden"
          >
            <motion.div
              className="flex flex-col gap-1 px-6 py-4"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } } }}
            >
              {NAV_LINKS.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  variants={{ hidden: { opacity: 0, x: -12 }, visible: { opacity: 1, x: 0 } }}
                  className={cn(
                    'rounded-md px-3 py-3 text-base text-ink/70 transition-colors active:bg-tint/60',
                    active === link.href.slice(1) && 'bg-tint font-medium text-primary',
                  )}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                className="mt-3"
                onClick={() => setOpen(false)}
                variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
              >
                <Button href="#contato" variant="outline" shape="pill" className="w-full">
                  Fale Conosco
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
