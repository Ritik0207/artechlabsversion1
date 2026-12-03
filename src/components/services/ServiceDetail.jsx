import { ArrowUpRight, Check, Minus } from 'lucide-react'
import { Button } from '../common/Button'
import { Reveal } from '../common/Reveal'
import { ServiceVisual } from '../common/ServiceVisual'
import { cn } from '../../utils/cn'

function ListBlock({ title, items, icon: Icon, dark }) {
  return (
    <div>
      <h3 className={cn('eyebrow', dark ? 'text-electric' : 'text-royal')}>{title}</h3>
      <ul className="mt-5 grid gap-3">
        {items.map((item) => (
          <li key={item} className={cn('flex items-start gap-3 leading-relaxed', dark ? 'text-on-dark' : 'text-ink')}>
            <Icon aria-hidden="true" className={cn('mt-1 size-4 shrink-0', dark ? 'text-electric' : 'text-royal')} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ServiceDetail({ service, index }) {
  const dark = index % 2 === 1
  const reversed = index % 2 === 1

  return (
    <section
      id={service.id}
      aria-labelledby={`${service.id}-title`}
      className={cn('relative overflow-hidden py-24 lg:py-28', dark ? 'bg-navy text-white' : index % 4 === 0 ? 'bg-white' : 'bg-canvas')}
    >
      {dark && <div aria-hidden="true" className="grid-lines-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />}
      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className={cn('lg:col-span-6', reversed && 'lg:order-2 lg:col-start-7')}>
            <div className="flex items-center gap-4">
              <span
                className={cn(
                  'flex size-12 items-center justify-center rounded-md border',
                  dark ? 'border-white/15 bg-white/5 text-electric' : 'border-line bg-white text-royal',
                )}
              >
                <service.icon aria-hidden="true" className="size-5" />
              </span>
              <span className={cn('font-mono text-sm', dark ? 'text-white/50' : 'text-muted')}>
                Service {service.number}
              </span>
            </div>
            <h2
              id={`${service.id}-title`}
              className={cn('mt-8 text-[2rem] leading-[1.12] font-bold sm:text-[2.5rem]', dark ? 'text-white' : 'text-navy')}
            >
              {service.title}
            </h2>
            <p className={cn('mt-6 text-lg leading-relaxed', dark ? 'text-on-dark' : 'text-muted')}>{service.description}</p>
            <Button
              to={`/contact?service=${service.id}`}
              variant={dark ? 'light' : 'primary'}
              withArrow
              className="mt-9"
            >
              Discuss a {service.shortTitle} project
            </Button>
          </Reveal>

          <Reveal delay={80} className={cn('lg:col-span-6', reversed && 'lg:order-1')}>
            <ServiceVisual type={service.visual} tone={dark ? 'dark' : 'light'} />
            <div className="mt-6">
              <p className={cn('eyebrow mb-3', dark ? 'text-white/50' : 'text-muted')}>Technologies & tools</p>
              <ul className="flex flex-wrap gap-2" aria-label={`Technologies for ${service.title}`}>
                {service.technologies.map((tech) => (
                  <li
                    key={tech}
                    className={cn(
                      'rounded-sm border px-2.5 py-1 font-mono text-xs',
                      dark ? 'border-white/15 text-white/80' : 'border-line bg-white text-ink',
                    )}
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal
          className={cn(
            'mt-16 grid gap-10 border-t pt-12 md:grid-cols-2 md:gap-14',
            dark ? 'border-white/10' : 'border-line',
          )}
        >
          <ListBlock title="Problems it solves" items={service.problems} icon={Minus} dark={dark} />
          <ListBlock title="What we deliver" items={service.deliverables} icon={dark ? Check : ArrowUpRight} dark={dark} />
        </Reveal>
      </div>
    </section>
  )
}
