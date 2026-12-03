import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../utils/cn'

const variants = {
  primary: 'bg-royal text-white hover:bg-royal-dark',
  dark: 'bg-navy text-white hover:bg-navy-800',
  light: 'bg-white text-navy hover:bg-mist',
  outline: 'border border-line bg-surface text-ink hover:border-ink/30 hover:bg-canvas',
  'outline-light': 'border border-white/25 text-white hover:border-white/60 hover:bg-white/5',
}

const sizes = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[0.9375rem]',
}

export function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  withArrow = false,
  className,
  children,
  ...props
}) {
  const classes = cn(
    'group inline-flex items-center justify-center gap-2 rounded-md font-display font-semibold tracking-[-0.005em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60',
    variants[variant],
    sizes[size],
    className,
  )

  const content = (
    <>
      {children}
      {withArrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  )
}

export function TextLink({ to, children, className, tone = 'royal', ...props }) {
  return (
    <Link
      to={to}
      className={cn(
        'group inline-flex items-center gap-1.5 font-display text-sm font-semibold',
        tone === 'royal' && 'text-royal hover:text-royal-dark',
        tone === 'light' && 'text-electric hover:text-white',
        tone === 'ink' && 'text-ink hover:text-royal',
        className,
      )}
      {...props}
    >
      <span className="underline decoration-current/0 underline-offset-4 transition-colors group-hover:decoration-current/40">
        {children}
      </span>
      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  )
}
