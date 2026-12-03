import { SectionHeading } from '../common/SectionHeading'
import { Reveal } from '../common/Reveal'
import { differentiators } from '../../data/company'

export function WhySection() {
  return (
    <section className="bg-canvas py-24 lg:py-32" aria-labelledby="why-heading">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Why ARTechLabs"
              title={<span id="why-heading">Built Around Your Business. Powered by Technology.</span>}
              description="We combine analytical rigour with engineering discipline, so the solutions we deliver are useful on day one and dependable for years."
            />
            <figure className="relative mt-10 overflow-hidden rounded-xl">
              <img
                src="/images/why-analytics.webp"
                alt="A developer working at a keyboard in front of a large monitor showing analytics dashboards"
                width="928"
                height="1152"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-[center_35%] lg:aspect-[5/4]"
              />
            </figure>
          </div>
        </div>

        <ul className="grid content-start sm:grid-cols-2 lg:col-span-7">
          {differentiators.map((item, index) => (
            <Reveal
              as="li"
              key={item.title}
              delay={(index % 2) * 80}
              className="border-t border-line py-9 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            >
              <item.icon aria-hidden="true" className="size-6 text-royal" />
              <h3 className="mt-6 text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
