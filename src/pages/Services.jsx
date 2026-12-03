import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { PageHero } from '../components/common/PageHero'
import { CtaSection } from '../components/common/CtaSection'
import { ServiceDetail } from '../components/services/ServiceDetail'
import { services } from '../data/services'

function ServiceIndex() {
  return (
    <nav aria-label="Services on this page" className="rounded-xl border border-line bg-white">
      <p className="eyebrow border-b border-line px-5 py-4 text-muted">On this page</p>
      <ol>
        {services.map((service) => (
          <li key={service.id} className="border-b border-line last:border-b-0">
            <a
              href={`#${service.id}`}
              className="group flex items-center gap-4 px-5 py-3.5 text-sm text-ink transition-colors hover:bg-canvas hover:text-royal"
            >
              <span className="font-mono text-xs text-muted group-hover:text-royal">{service.number}</span>
              <service.icon aria-hidden="true" className="size-4 text-royal" />
              <span className="font-medium">{service.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default function Services() {
  useDocumentMeta({
    title: 'Services | ARTechLabs',
    description:
      'Data analytics, business intelligence, data processing, custom software, websites, web applications, and business automation services from ARTechLabs.',
  })

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Data, software, and digital solutions built around your business."
        description="From analysing the information you already have to engineering the platforms you need next, each service is delivered with the same focus on clarity, quality, and measurable value."
        aside={<ServiceIndex />}
      />
      {services.map((service, index) => (
        <ServiceDetail key={service.id} service={service} index={index} />
      ))}
      <CtaSection
        title="Not sure which service fits?"
        description="Tell us about the challenge you are facing. We will help you identify the right approach, whether that is one service or a combination."
        ctaLabel="Talk to Our Team"
      />
    </>
  )
}
