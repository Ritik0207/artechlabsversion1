import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { PageHero } from '../components/common/PageHero'
import { SectionHeading, Eyebrow } from '../components/common/SectionHeading'
import { Reveal } from '../components/common/Reveal'
import { ServiceVisual } from '../components/common/ServiceVisual'
import { TextLink } from '../components/common/Button'
import { CtaSection } from '../components/common/CtaSection'
import { values } from '../data/company'
import { services } from '../data/services'

const capabilityGroups = [
  { title: 'Data Analytics', serviceIds: ['data-analytics', 'data-processing'], visual: 'analytics', text: 'Structuring, analysing, and visualising business data so teams can make decisions on evidence rather than instinct.' },
  { title: 'Software Engineering', serviceIds: ['software-development'], visual: 'architecture', text: 'Designing and building business software, APIs, and backend systems with sound architecture and maintainable code.' },
  { title: 'Web Development', serviceIds: ['website-development', 'web-applications'], visual: 'webapp', text: 'Responsive websites and web applications that present a business clearly and support how it operates day to day.' },
  { title: 'Automation', serviceIds: ['business-automation'], visual: 'automation', text: 'Connecting systems and automating repetitive processes to reduce manual effort and operational errors.' },
]

function WhoWeAre() {
  return (
    <section className="bg-white py-24 lg:py-32" aria-labelledby="who-heading">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-6">
          <figure className="overflow-hidden rounded-xl">
            <img
              src="/images/about-workspace.webp"
              alt="A quiet engineering workspace with code and an analytics dashboard on two monitors"
              width="1264"
              height="848"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
        </Reveal>
        <Reveal delay={80} className="lg:col-span-5 lg:col-start-8 lg:self-center">
          <SectionHeading eyebrow="Who we are" title={<span id="who-heading">Technology partners for practical business problems.</span>} />
          <div className="mt-6 space-y-5 leading-relaxed text-muted">
            <p>
              ARTechLabs is a technology company working across data analytics, software development, and digital
              solutions. We help organisations make sense of their information, build the software they need, and
              present themselves clearly online.
            </p>
            <p>
              Our work sits where business understanding meets technical execution. Before we write code or build a
              dashboard, we take time to understand the problem, the people affected by it, and what a successful
              outcome looks like.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function MissionVision() {
  const items = [
    { label: 'Our Mission', text: 'To empower businesses with intelligent data solutions and dependable digital technology.' },
    { label: 'Our Vision', text: 'To become a trusted technology partner for businesses seeking smarter, more connected, and more efficient ways to operate.' },
  ]
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white lg:py-32" aria-label="Mission and vision">
      <div aria-hidden="true" className="grid-lines-dark absolute inset-0" />
      <div className="container-page relative grid gap-0 lg:grid-cols-2">
        {items.map((item, index) => (
          <Reveal
            key={item.label}
            delay={index * 100}
            className={index === 0 ? 'border-b border-white/10 pb-14 lg:border-r lg:border-b-0 lg:pr-14 lg:pb-0' : 'pt-14 lg:pt-0 lg:pl-14'}
          >
            <Eyebrow tone="light">{item.label}</Eyebrow>
            <h2 className="mt-8 text-2xl leading-snug font-semibold sm:text-3xl sm:leading-snug">{item.text}</h2>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function WhatDrivesUs() {
  return (
    <section className="bg-canvas py-24 lg:py-32" aria-labelledby="values-heading">
      <div className="container-page grid gap-14 lg:grid-cols-12">
        <SectionHeading
          eyebrow="What drives us"
          title={<span id="values-heading">The principles behind how we work.</span>}
          description="These values shape how we approach problems, communicate with clients, and develop our team."
          className="lg:col-span-4"
        />
        <ol className="lg:col-span-7 lg:col-start-6">
          {values.map((value, index) => (
            <Reveal
              as="li"
              key={value.title}
              delay={index * 60}
              className="grid grid-cols-[2.5rem_1fr] gap-x-5 border-t border-line py-8 last:border-b sm:grid-cols-[3rem_12rem_1fr] sm:items-start"
            >
              <value.icon aria-hidden="true" className="size-6 text-royal" />
              <h3 className="text-lg font-bold text-navy">{value.title}</h3>
              <p className="col-start-2 mt-2 leading-relaxed text-muted sm:col-start-3 sm:mt-0">{value.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Capabilities() {
  return (
    <section className="bg-white py-24 lg:py-32" aria-labelledby="capabilities-heading">
      <div className="container-page">
        <SectionHeading
          eyebrow="Our capabilities"
          title={<span id="capabilities-heading">Four disciplines, one connected practice.</span>}
          description="Each capability can stand alone, but they are strongest together: clean data feeds better software, and better software produces better data."
        />
        <div className="mt-14 grid overflow-hidden rounded-xl border border-line md:grid-cols-2">
          {capabilityGroups.map((group, index) => (
            <Reveal
              as="article"
              key={group.title}
              delay={(index % 2) * 80}
              className="flex flex-col border-line p-7 sm:p-10 md:odd:border-r [&:nth-child(-n+2)]:border-b max-md:[&:nth-child(3)]:border-b"
            >
              <span className="font-mono text-sm text-muted">0{index + 1}</span>
              <h3 className="mt-4 text-2xl font-bold text-navy">{group.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{group.text}</p>
              <ServiceVisual type={group.visual} className="my-8" />
              <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3">
                {group.serviceIds.map((id) => {
                  const service = services.find((s) => s.id === id)
                  return (
                    <TextLink key={id} to={`/services#${id}`}>
                      {service.shortTitle}
                    </TextLink>
                  )
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function About() {
  useDocumentMeta({
    title: 'About Us | ARTechLabs',
    description:
      'Learn about ARTechLabs, a technology company focused on data analytics, software development, and digital solutions that create measurable business value.',
  })

  return (
    <>
      <PageHero
        eyebrow="About ARTechLabs"
        title="Engineering Better Possibilities Through Technology."
        description="ARTechLabs is built around a simple idea: technology should solve meaningful problems and create measurable value."
      />
      <WhoWeAre />
      <MissionVision />
      <WhatDrivesUs />
      <Capabilities />
      <CtaSection />
    </>
  )
}
