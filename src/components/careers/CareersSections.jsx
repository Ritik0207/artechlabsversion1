import { CircleCheck } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'
import { Reveal } from '../common/Reveal'
import { ProcessTimeline } from '../common/ProcessTimeline'
import { Accordion } from '../common/Accordion'
import { whyJoin, whoCanApply, applicationSteps } from '../../data/internships'
import { careersFaqs } from '../../data/faqs'

export function WhyJoin() {
  return (
    <section className="bg-white py-24 lg:py-32" aria-labelledby="why-join-heading">
      <div className="container-page grid gap-14 lg:grid-cols-12">
        <SectionHeading
          eyebrow="Why join us"
          title={<span id="why-join-heading">Why Join ARTechLabs?</span>}
          description="Our internships are built around doing real work with guidance, so you leave with practical experience rather than a certificate alone."
          className="lg:col-span-4"
        />
        <ol className="grid sm:grid-cols-2 lg:col-span-8">
          {whyJoin.map((item, index) => (
            <Reveal
              as="li"
              key={item.title}
              delay={(index % 2) * 70}
              className="border-t border-line py-8 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            >
              <span className="font-mono text-sm text-royal">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function WhoCanApply() {
  return (
    <section className="bg-white py-24 lg:py-32" aria-labelledby="who-apply-heading">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <figure className="overflow-hidden rounded-xl">
            <img
              src="/images/careers-collaboration.webp"
              alt="Two early-career developers reviewing code together on a laptop"
              width="1264"
              height="848"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading
            eyebrow="Eligibility"
            title={<span id="who-apply-heading">Who Can Apply?</span>}
            description="The program is open to anyone with an interest in technology, problem-solving, and continuous learning."
          />
          <ul className="mt-10 border-t border-line">
            {whoCanApply.map((item) => (
              <li key={item} className="flex items-center gap-4 border-b border-line py-4 text-ink">
                <CircleCheck aria-hidden="true" className="size-5 shrink-0 text-royal" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Prior work experience is not required. Selection is based on the application review and assessment.
          </p>
        </div>
      </div>
    </section>
  )
}

export function ApplicationProcess() {
  return (
    <section className="border-y border-line bg-canvas py-24 lg:py-28" aria-labelledby="process-heading">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            eyebrow="How it works"
            title={<span id="process-heading">Application Process</span>}
            className="lg:col-span-7"
          />
          <p className="leading-relaxed text-muted lg:col-span-5">
            Every application is reviewed individually. Submitting an application does not guarantee selection.
          </p>
        </div>
        <ProcessTimeline steps={applicationSteps} className="mt-16" />
      </div>
    </section>
  )
}

export function CareersFaq() {
  return (
    <section className="bg-canvas py-24 lg:py-32" aria-labelledby="faq-heading">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <SectionHeading
          eyebrow="FAQ"
          title={<span id="faq-heading">Questions about the internship.</span>}
          description="Clear answers on structure, eligibility, and compensation."
          className="lg:col-span-4"
        />
        <Accordion items={careersFaqs} defaultOpenId={careersFaqs[0].id} className="lg:col-span-8" />
      </div>
    </section>
  )
}
