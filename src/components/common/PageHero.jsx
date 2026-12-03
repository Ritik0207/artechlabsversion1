import { Eyebrow } from './SectionHeading'
import { cn } from '../../utils/cn'

export function PageHero({ eyebrow, title, description, children, aside, className }) {
  return (
    <section className={cn('relative overflow-hidden border-b border-line bg-canvas', className)}>
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="container-page relative pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pb-24">
        <div className={cn('grid gap-12', aside && 'lg:grid-cols-12 lg:items-end')}>
          <div className={cn(aside ? 'lg:col-span-7' : 'max-w-4xl')}>
            {eyebrow && <Eyebrow className="mb-6">{eyebrow}</Eyebrow>}
            <h1 className="text-[2.5rem] leading-[1.06] font-extrabold text-navy sm:text-5xl lg:text-[4rem]">{title}</h1>
            {description && (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{description}</p>
            )}
            {children && <div className="mt-9">{children}</div>}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  )
}
