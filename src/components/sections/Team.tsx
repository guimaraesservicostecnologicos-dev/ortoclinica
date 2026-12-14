import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { TEAM, type TeamMember } from '../../data/team'
import { Reveal } from '../ui/Reveal'
import { imageSettle, imageUnveil, staggerItem, staggerItemUp } from '../../lib/motion'
import { cn } from '../../lib/utils'

/** Branded stand-in until the real portraits arrive. */
function Portrait({ member, className }: { member: TeamMember; className?: string }) {
  if (member.photo) {
    return (
      <img
        src={member.photo}
        alt={member.name}
        className={cn('h-full w-full object-cover object-top', className)}
      />
    )
  }
  return (
    <div
      aria-hidden
      className={cn(
        'flex h-full w-full items-center justify-center bg-gradient-to-br from-primary-dark to-primary',
        className,
      )}
    >
      <span className="font-sans text-5xl font-light tracking-wide text-white/70">
        {member.initials}
      </span>
    </div>
  )
}

export function Team() {
  const trackRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(true)
  const [selected, setSelected] = useState<TeamMember | null>(null)

  const syncArrows = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setAtStart(el.scrollLeft <= 1)
    setAtEnd(el.scrollLeft >= max - 1)
  }, [])

  useEffect(() => {
    syncArrows()
    window.addEventListener('resize', syncArrows)
    return () => window.removeEventListener('resize', syncArrows)
  }, [syncArrows])

  // Escape closes the detail view, and the page behind it stays put
  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selected])

  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('article')
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth
    el.scrollBy({ left: step * direction, behavior: 'smooth' })
  }

  return (
    <section id="equipe" className="scroll-mt-[-2rem] bg-primary-dark py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="text-center text-xs font-semibold tracking-[0.2em] text-accent-steel uppercase">
            Nossa equipe
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-5 text-center font-sans text-3xl leading-tight font-normal tracking-tight text-white md:text-[2.5rem]">
            Conheça nossos especialistas
          </h2>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mx-auto mt-5 max-w-xl text-center text-base leading-relaxed text-white/70">
            Cada área da ortopedia com um especialista dedicado. Toque em um profissional para
            ver a formação completa.
          </p>
        </Reveal>

        {/* The whole track triggers at once and staggers its cards: per-card
            viewport triggers would leave off-screen cards stuck hidden */}
        <motion.div
          ref={trackRef}
          onScroll={syncArrows}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto overflow-y-hidden scroll-smooth md:mt-10"
        >
          {TEAM.map((member) => (
            <motion.article
              key={member.name}
              variants={staggerItem}
              className="w-[72%] shrink-0 snap-start sm:w-[42%] lg:w-[30%]"
            >
              <motion.button
                type="button"
                onClick={() => setSelected(member)}
                aria-label={`Ver detalhes de ${member.name}`}
                variants={imageUnveil}
                whileTap={{ scale: 0.97 }}
                className="group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-2xl ring-1 ring-white/10 transition-shadow duration-300 hover:ring-white/25"
              >
                <motion.div variants={imageSettle} className="h-full w-full">
                  <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]">
                    <Portrait member={member} />
                  </div>
                </motion.div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-darker/90 via-primary-darker/25 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

                <div className="absolute inset-x-0 bottom-0 p-5 text-left transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <h3 className="font-sans text-lg leading-tight font-medium text-white">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/70">{member.role}</p>
                  <p className="mt-2 text-xs font-medium tracking-wide text-accent-light opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    Ver formação →
                  </p>
                </div>
              </motion.button>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <div className="mt-6 flex justify-center gap-3">
        {[
          { dir: -1 as const, Icon: ChevronLeft, label: 'Ver especialistas anteriores', disabled: atStart },
          { dir: 1 as const, Icon: ChevronRight, label: 'Ver próximos especialistas', disabled: atEnd },
        ].map(({ dir, Icon, label, disabled }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            onClick={() => scrollByCard(dir)}
            disabled={disabled}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-[color,background-color,border-color,transform] duration-200',
              disabled
                ? 'cursor-default border-white/10 text-white/25'
                : 'cursor-pointer hover:border-white/50 hover:bg-white/10 active:scale-90',
            )}
          >
            <Icon size={20} />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="absolute inset-0 bg-primary-darker/70 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="medico-nome"
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12, transition: { duration: 0.18 } }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="relative grid max-h-full w-full max-w-3xl overflow-y-auto rounded-2xl bg-white md:grid-cols-[minmax(0,42%)_1fr]"
            >
              <div className="aspect-[3/4] w-full md:aspect-auto md:h-full">
                <Portrait member={selected} />
              </div>

              <motion.div
                className="p-7 md:p-9"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } } }}
              >
                <motion.h3
                  id="medico-nome"
                  variants={staggerItemUp}
                  className="font-sans text-2xl leading-tight font-medium tracking-tight text-ink"
                >
                  {selected.name}
                </motion.h3>

                <motion.p variants={staggerItemUp} className="mt-2 text-sm font-medium text-primary">
                  {selected.role}
                </motion.p>

                <motion.p variants={staggerItemUp} className="mt-4 text-xs tracking-wide text-body/70 uppercase">
                  {selected.rqe ? `${selected.crm} · ${selected.rqe}` : selected.crm}
                </motion.p>

                <motion.span
                  aria-hidden
                  variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.6 } } }}
                  className="mt-5 block h-px w-12 origin-left bg-accent"
                />

                <motion.p variants={staggerItemUp} className="mt-5 text-sm leading-relaxed text-body">
                  {selected.bio}
                </motion.p>
              </motion.div>

              <button
                ref={closeRef}
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fechar"
                className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-ink transition-[background-color,transform] duration-200 hover:rotate-90 hover:bg-white active:scale-90"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
