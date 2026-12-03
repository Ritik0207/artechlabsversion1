import { Button } from '../common/Button'
import { Eyebrow } from '../common/SectionHeading'
import { HeroVisual } from './HeroVisual'
import { services } from '../../data/services'

export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-canvas">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_30%,transparent)]" />
      <div className="container-page relative grid gap-16 pt-32 pb-20 sm:pt-40 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-28">
        <div className="lg:col-span-6">
          <Eyebrow className="mb-7">Data · Software · Digital</Eyebrow>
          <h1 className="text-[2.5rem] leading-[1.04] font-extrabold text-navy sm:text-[3.5rem] lg:text-[3.75rem] xl:text-[4.25rem]">
            Turning Data Into Decisions.{' '}
            <span className="text-royal">Ideas Into Digital Solutions.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            ARTechLabs helps businesses unlock the potential of data and technology through intelligent analytics,
            custom software, and modern digital experiences.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button to="/services" size="lg" withArrow>
              Explore Our Services
            </Button>
            <Button to="/contact" size="lg" variant="outline">
              Talk to Our Team
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-6">
          <HeroVisual />
        </div>
      </div>

      <div className="relative border-t border-line bg-white">
        <div className="container-page">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" aria-label="Service areas">
            {services.map((service, index) => (
              <li
                key={service.id}
                className={[
                  'flex items-center gap-3 border-line py-5 text-sm font-medium text-ink',
                  index % 2 === 1 ? 'pl-4 sm:pl-0' : '',
                  'border-b sm:border-b-0',
                  index >= 4 ? 'border-b-0' : '',
                  'sm:[&:nth-child(-n+3)]:border-b lg:[&:nth-child(-n+3)]:border-b-0',
                  'lg:border-l lg:pl-5 lg:first:border-l-0 lg:first:pl-0',
                ].join(' ')}
              >
                <service.icon aria-hidden="true" className="size-4 shrink-0 text-royal" />
                <span className="leading-snug">{service.shortTitle}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
