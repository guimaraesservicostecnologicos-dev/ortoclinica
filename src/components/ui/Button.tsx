import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

type CommonProps = {
  children: React.ReactNode
  variant?: 'solid' | 'solid-light' | 'outline' | 'outline-light'
  /** `pill` is the fully-rounded shape used by the header CTA. */
  shape?: 'rounded' | 'pill'
  className?: string
}

type ButtonProps = CommonProps & {
  href: string
  external?: boolean
}

// Lifts slightly on hover and presses in on click, so every CTA gives
// tactile feedback without needing a JS animation per button.
const baseStyles =
  'group/btn inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-out cursor-pointer hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] active:duration-75'

const shapes = {
  rounded: 'rounded-md',
  pill: 'rounded-full',
}

const variants = {
  solid: 'bg-accent text-white hover:bg-accent-dark hover:shadow-lg hover:shadow-accent/30',
  /** White fill for dark backgrounds — the hero's primary CTA */
  'solid-light': 'bg-white text-primary-darker hover:bg-white/90 hover:shadow-lg hover:shadow-black/25',
  outline: 'border border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-white',
  'outline-light': 'border border-white/70 text-white hover:bg-white hover:text-primary-dark',
}

export function Button({
  children,
  href,
  variant = 'solid',
  shape = 'rounded',
  external,
  className,
}: ButtonProps) {
  const classes = cn(baseStyles, shapes[shape], variants[variant], className)

  if (external || href.startsWith('http') || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    )
  }

  return (
    <Link to={href} className={classes}>
      {children}
    </Link>
  )
}
