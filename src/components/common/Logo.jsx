import { Link } from 'react-router'
import { cn } from '../../utils/cn'

export function LogoMark({ className, inverted = false }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={cn('size-8 shrink-0', className)}>
      <rect width="32" height="32" rx="6" fill={inverted ? '#FFFFFF' : '#101B35'} />
      <path
        d="M7 24 13.5 8h1L21 24"
        stroke={inverted ? '#101B35' : '#FFFFFF'}
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="square"
      />
      <path d="M10 18h15" stroke={inverted ? '#101B35' : '#FFFFFF'} strokeWidth="2.4" strokeLinecap="square" />
      <path d="M21 18v6" stroke="#5C8DFF" strokeWidth="2.4" strokeLinecap="square" />
      <circle cx="25" cy="18" r="2.2" fill="#5C8DFF" />
    </svg>
  )
}

export function Logo({ inverted = false, className, onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={cn('inline-flex items-center gap-2.5 rounded-sm', className)}
      aria-label="ARTechLabs home"
    >
      <LogoMark inverted={inverted} />
      <span
        className={cn(
          'font-display text-[1.1875rem] leading-none font-extrabold tracking-[-0.03em]',
          inverted ? 'text-white' : 'text-navy',
        )}
      >
        ARTech<span className={cn('font-semibold', inverted ? 'text-electric' : 'text-royal')}>Labs</span>
      </span>
    </Link>
  )
}
