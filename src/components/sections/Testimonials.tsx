import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { TESTIMONIALS } from '../../data/testimonials'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { EASE_OUT } from '../../lib/motion'
import { cn } from '../../lib/utils'

const PAGE_SIZE = 2

export function Testimonials() {
  const pages = Math.ceil(TESTIMONIALS.length / PAGE_SIZE)
  // [page, direction]: direction tells the cards which side to slide toward
  const [[page, direction], setPageState] = useState<[number, 1 | -1]>([0, 1])

  const items = TESTIMONIALS.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE)

  const go = (dir: 1 | -1) => setPageState(([p]) => [(p + dir + pages) % pages, dir])
  const goTo = (i: number) => setPageState(([p]) => [i, i >= p ? 1 : -1])

  return (
    <section className="bg-bg-warm px-6 py-20 md:px-10 md:py-28">
      <SectionHeading
        eyebrow="Depoimentos"
        title="Veja o que dizem"
        emphasis="nossos pacientes"
        align="center"
        className="mx-auto max-w-2xl"
      />

      <Reveal delay={0.12} className="relative mx-auto mt-14 max-w-4xl">
        <div className="flex items-center gap-4">
          <button
            aria-label="Depoimento anterior"
            onClick={() => go(-1)}
            className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-primary/20 text-primary transition-[background-color,border-color,transform] duration-200 hover:border-primary/40 hover:bg-white active:scale-90 sm:flex"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="grid flex-1 gap-6 overflow-hidden sm:grid-cols-2">
            <AnimatePresence mode="wait" custom={direction}>
              {items.map((t, idx) => (
                <motion.div
                  key={t.name}
                  custom={direction}
                  variants={{
                    enter: (dir: number) => ({ opacity: 0, x: 40 * dir }),
                    center: { opacity: 1, x: 0 },
                    exit: (dir: number) => ({ opacity: 0, x: -40 * dir }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                  className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm shadow-black/5 transition-shadow duration-300 hover:shadow-lg hover:shadow-black/[0.07]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-tint font-semibold text-primary">
                      {t.initial}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">{t.name}</p>
                      <p className="text-xs text-body/70">
                        {t.context} — {t.date}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-0.5 text-accent">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.4 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 18, delay: 0.2 + i * 0.05 }}
                      >
                        <Star size={14} fill="currentColor" strokeWidth={0} />
                      </motion.span>
                    ))}
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-body">“{t.quote}”</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <button
            aria-label="Próximo depoimento"
            onClick={() => go(1)}
            className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-primary/20 text-primary transition-[background-color,border-color,transform] duration-200 hover:border-primary/40 hover:bg-white active:scale-90 sm:flex"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              aria-label={`Ir para página ${i + 1} de depoimentos`}
              aria-current={i === page ? 'true' : undefined}
              onClick={() => goTo(i)}
              className={cn(
                'h-2.5 cursor-pointer rounded-full transition-all duration-300 ease-out',
                i === page ? 'w-7 bg-primary' : 'w-2.5 bg-primary/20 hover:bg-primary/40',
              )}
            />
          ))}
        </div>
      </Reveal>
    </section>
  )
}
