import { Check } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'
import { TextLink } from '../common/Button'
import { ServiceVisual } from '../common/ServiceVisual'
import { Reveal } from '../common/Reveal'
import { services } from '../../data/services'
import { cn } from '../../utils/cn'

function ServiceIcon({ icon: Icon, tone = 'light' }) {
  return (
    <span
      className={cn(
        'flex size-11 items-center justify-center rounded-md border',
        tone === 'light' ? 'border-line bg-canvas text-royal' : 'border-white/15 bg-white/5 text-electric',
      )}
    >
      <Icon aria-hidden="true" className="size-5" />
    </span>
  )
}

function HighlightList({ items, tone = 'light', columns = false }) {
  return (
    <ul className={cn('grid gap-2.5 text-sm', columns && 'sm:grid-cols-2 sm:gap-x-6')}>
      {items.map((item) => (
        <li key={item} className={cn('flex items-start gap-2.5', tone === 'light' ? 'text-ink' : 'text-on-dark')}>
          <Check aria-hidden="true" className={cn('mt-0.5 size-4 shrink-0', tone === 'light' ? 'text-royal' : 'text-electric')} />
          {item}
        </li>
      ))}
    </ul>
  )
}

function FeaturedService({ service }) {
  return (
    <Reveal as="article" className="flex flex-col border-line bg-white p-7 sm:p-10 lg:border-r lg:last:border-r-0">
      <div className="flex items-center justify-between">
        <ServiceIcon icon={service.icon} />
        <span className="font-mono text-sm text-muted">{service.number}</span>
      </div>
      <h3 className="mt-8 text-2xl font-bold text-navy">{service.title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{service.summary}</p>
      <ServiceVisual type={service.visual} className="my-8" />
      <HighlightList items={service.highlights} columns />
      <TextLink to={`/services#${service.id}`} className="mt-8">
        Learn more<span className="sr-only"> about {service.title}</span>
      </TextLink>
    </Reveal>
  )
}

function SpotlightService({ service }) {
  return (
    <Reveal as="article" className="relative overflow-hidden rounded-xl bg-navy text-white">
      <div aria-hidden="true" className="grid-lines-dark absolute inset-0" />
      <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-14">
        <div>
          <div className="flex items-center gap-4">
            <ServiceIcon icon={service.icon} tone="dark" />
            <span className="font-mono text-sm text-white/50">{service.number}</span>
          </div>
          <h3 className="mt-8 text-2xl font-bold sm:text-3xl">{service.title}</h3>
          <p className="mt-4 max-w-lg leading-relaxed text-on-dark">{service.summary}</p>
          <div className="mt-8">
            <HighlightList items={service.highlights} tone="dark" columns />
          </div>
          <TextLink to={`/services#${service.id}`} tone="light" className="mt-9">
            Learn more<span className="sr-only"> about {service.title}</span>
          </TextLink>
        </div>
        <ServiceVisual type={service.visual} tone="dark" />
      </div>
    </Reveal>
  )
}

function ListService({ service, index }) {
  return (
    <Reveal
      as="article"
      delay={index * 60}
      className="grid gap-6 border-b border-line py-10 first:border-t md:grid-cols-12 md:gap-8 lg:py-12"
    >
      <div className="flex items-start gap-5 md:col-span-5">
        <span className="pt-1 font-mono text-sm text-muted">{service.number}</span>
        <div>
          <service.icon aria-hidden="true" className="mb-4 size-6 text-royal" />
          <h3 className="text-xl font-bold text-navy sm:text-2xl">{service.title}</h3>
        </div>
      </div>
      <div className="md:col-span-4">
        <p className="leading-relaxed text-muted">{service.summary}</p>
        <TextLink to={`/services#${service.id}`} className="mt-5">
          Learn more<span className="sr-only"> about {service.title}</span>
        </TextLink>
      </div>
      <div className="md:col-span-3">
        <ServiceVisual type={service.visual} framed={false} className="mb-5 hidden rounded-md border border-line bg-canvas p-3 md:block" />
        <ul className="flex flex-wrap gap-2">
          {service.highlights.map((item) => (
            <li key={item} className="rounded-sm border border-line bg-white px-2.5 py-1 text-xs text-ink">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

export function ServicesOverview() {
  const [first, second, third, ...rest] = services

  return (
    <section className="bg-canvas py-24 lg:py-32" aria-labelledby="services-heading">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Services"
            title={<span id="services-heading">What We Do</span>}
            description="Six connected disciplines, from understanding your data to building the systems that run on it."
          />
          <TextLink to="/services" tone="ink" className="shrink-0">
            View all services
          </TextLink>
        </div>

        <div className="mt-14 grid overflow-hidden rounded-xl border border-line lg:grid-cols-2">
          <FeaturedService service={first} />
          <div className="border-t border-line lg:border-t-0">
            <FeaturedService service={second} />
          </div>
        </div>

        <div className="mt-6">
          <SpotlightService service={third} />
        </div>

        <div className="mt-16">
          {rest.map((service, index) => (
            <ListService key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
