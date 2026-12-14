import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { imageSettle, imageUnveil, staggerItem } from '../../lib/motion'
import ambulatorio from '../../assets/about/ambulatorio.webp'
import urgencia from '../../assets/about/urgencia.webp'
import cirurgia from '../../assets/about/cirurgia.webp'

const BLOCKS = [
  {
    label: 'Ambulatório',
    text: 'Especialistas de cada área do aparelho locomotor, diagnóstico por imagem e reabilitação reunidos no mesmo hospital.',
    tags: ['Consultas'],
    image: ambulatorio,
    alt: 'Ortopedista da Ortoclínica analisando uma radiografia no consultório',
  },
  {
    label: 'Urgência',
    text: 'Fraturas, luxações e traumas atendidos a qualquer hora, com equipe de plantão no mesmo prédio.',
    tags: ['24 horas', 'Trauma'],
    image: urgencia,
    alt: 'Entrada da urgência da Ortoclínica',
  },
  {
    label: 'Cirurgia',
    text: 'Centro cirúrgico equipado para procedimentos de alta complexidade, das técnicas artroscópicas às próteses.',
    tags: ['Centro cirúrgico', 'Internação'],
    image: cirurgia,
    alt: 'Equipe cirúrgica da Ortoclínica em procedimento',
  },
]

export function About() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl scroll-mt-[-2rem] px-6 py-14 md:px-10 md:py-16">
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          A Ortoclínica
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="mt-5 max-w-2xl font-sans text-3xl leading-[1.15] font-normal tracking-tight text-ink md:text-[2.5rem]">
          Do atendimento planejado à urgência que não pode esperar.
        </h2>
      </Reveal>

      {/* The whole track triggers at once and staggers its cards: per-card
          viewport triggers would leave off-screen cards stuck hidden */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } } }}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto overflow-y-hidden scroll-smooth md:mt-10"
      >
        {BLOCKS.map((block) => (
          <motion.article
            key={block.label}
            variants={staggerItem}
            className="group w-[80%] shrink-0 snap-start sm:w-[46%] md:w-[calc((100%-3rem)/3)]"
          >
            <motion.div
              variants={imageUnveil}
              className="relative aspect-square overflow-hidden rounded-2xl"
            >
              <motion.div variants={imageSettle} className="h-full w-full">
                <img
                  src={block.image}
                  alt={block.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </motion.div>
              <div className="pointer-events-none absolute top-4 right-4 flex flex-wrap justify-end gap-2">
                {block.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-black/35 px-3 py-1 text-xs font-medium text-white backdrop-blur-md"
                  >
                    {tag}
                  </span>
                ))}
                </div>

                {/* Frosted band carries the label over the photo */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-black/35 px-5 py-4 backdrop-blur-md">
                  <h3 className="flex items-center justify-between font-sans text-lg font-normal tracking-tight text-white">
                    {block.label}
                    <span
                      aria-hidden
                      className="h-px w-0 bg-white/70 transition-[width] duration-500 ease-out group-hover:w-10"
                    />
                  </h3>
                </div>
              </motion.div>

              <p className="mt-5 text-sm leading-relaxed text-body">{block.text}</p>
            </motion.article>
          ))}
      </motion.div>
    </section>
  )
}
