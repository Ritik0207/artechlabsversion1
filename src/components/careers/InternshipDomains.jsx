import { SectionHeading } from '../common/SectionHeading'
import { Reveal } from '../common/Reveal'
import { internshipDomains } from '../../data/internships'

export function InternshipCard({ domain, index }) {
  return (
    <Reveal
      as="article"
      delay={(index % 3) * 70}
      className="group flex flex-col border-line bg-white p-7 transition-colors hover:bg-canvas sm:p-8"
      aria-labelledby={`domain-${domain.id}`}
    >
      <div className="flex items-start justify-between">
        <domain.icon aria-hidden="true" className="size-6 text-royal" />
        <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <h3 id={`domain-${domain.id}`} className="mt-8 text-xl font-bold text-navy">
        {domain.title}
      </h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{domain.summary}</p>
      <ul className="mt-6 flex flex-col border-t border-line pt-5" aria-label={`${domain.title} skills`}>
        {domain.skills.map((skill) => (
          <li key={skill} className="flex items-center gap-3 py-1.5 text-sm text-ink">
            <span aria-hidden="true" className="size-1 shrink-0 rounded-full bg-royal" />
            {skill}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export function InternshipDomains() {
  return (
    <section id="internship-domains" className="bg-canvas py-24 lg:py-32" aria-labelledby="domains-heading">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            eyebrow="Internship domains"
            title={<span id="domains-heading">Choose the area you want to grow in.</span>}
            className="lg:col-span-7"
          />
          <p className="leading-relaxed text-muted lg:col-span-5">
            Every domain follows the same two-phase structure. Pick the one that best matches your interests; you can
            mention related skills in your application.
          </p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {internshipDomains.map((domain, index) => (
            <InternshipCard key={domain.id} domain={domain} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
