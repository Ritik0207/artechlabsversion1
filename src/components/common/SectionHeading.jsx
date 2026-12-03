import { cn } from '../../utils/cn'

export function Eyebrow({ children, tone = 'dark', className }) {
  return (
    <p
      className={cn(
        'eyebrow inline-flex items-center gap-2.5',
        tone === 'dark' ? 'text-royal' : 'text-electric',
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-6 bg-current" />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'dark',
  align = 'left',
  as: Tag = 'h2',
  className,
  titleClassName,
}) {
  const isLight = tone === 'light'
  return (
    <div className={cn(align === 'center' && 'mx-auto text-center', 'max-w-3xl', className)}>
      {eyebrow && (
        <Eyebrow tone={tone} className={cn('mb-5', align === 'center' && 'justify-center')}>
          {eyebrow}
        </Eyebrow>
      )}
      <Tag
        className={cn(
          'text-[2rem] leading-[1.12] font-bold sm:text-[2.5rem] lg:text-[2.875rem]',
          isLight ? 'text-white' : 'text-navy',
          titleClassName,
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className={cn('mt-5 text-base leading-relaxed sm:text-lg', isLight ? 'text-on-dark' : 'text-muted')}>
          {description}
        </p>
      )}
    </div>
  )
}
