import { useRef } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '../ui/Button'
import { EASE_OUT } from '../../lib/motion'
import heroBg from '../../assets/hero/frente-ortoclinica.webp'

const HEADLINE = ['Ortopedia de excelência,', 'feita para você.']

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  // 0 while the hero sits at the top, 1 once it has fully scrolled away
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // No top padding here: the header's own bottom padding is the entire gap,
  // which keeps the logo optically centered in the white band above the card.
  return (
    <div id="topo" className="px-[var(--frame)] pb-[var(--frame)]">
      <section
        ref={sectionRef}
        className="relative flex min-h-[calc(100dvh-var(--header-h)-var(--frame))] items-center overflow-hidden rounded-3xl px-6 py-16 md:rounded-[2rem] md:px-12 md:py-20"
      >
        {/* Photo drifts slower than the page (parallax) and settles from a
            slow zoom on load. Oversized vertically so the drift never shows an edge. */}
        <motion.div
          aria-hidden
          className="absolute inset-x-0 -top-[10%] h-[120%] bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})`, y: bgY }}
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: EASE_OUT }}
        />

        {/* Brand-color wash over the photo: heavier on the left so the copy
            stays legible, lighter on the right to let the image read through */}
        <div className="pointer-events-none absolute inset-0 bg-primary-darker/70" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary-darker/70 via-primary-darker/35 to-transparent" />

        <motion.div className="relative max-w-2xl" style={{ y: contentY, opacity: contentOpacity }}>
          <h1 className="text-4xl leading-[1.05] font-normal tracking-tight text-white md:text-[3.25rem]">
            {/* Each line rises out of its own mask */}
            {HEADLINE.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: EASE_OUT }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.45, ease: EASE_OUT }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75"
          >
            Acesso imediato a especialistas de referência em cada área da ortopedia, com
            diagnóstico preciso, tecnologia avançada e acompanhamento próximo do primeiro
            atendimento até a reabilitação completa.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE_OUT }}
            className="mt-9"
          >
            <Button href="#contato" variant="solid-light">
              Agende sua consulta
              <ArrowRight size={16} className="transition-transform duration-200 group-hover/btn:translate-x-1" />
            </Button>
          </motion.div>
        </motion.div>

        <motion.a
          href="#sobre"
          aria-label="Rolar para o conteúdo"
          style={{ opacity: contentOpacity }}
          className="absolute bottom-8 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-white/30 text-white/80 transition-colors hover:border-white/60 hover:bg-white/10 hover:text-white"
        >
          <ChevronDown size={20} className="animate-bounce-slow" />
        </motion.a>
      </section>
    </div>
  )
}
