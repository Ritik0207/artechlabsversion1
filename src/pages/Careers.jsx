import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { PageHero } from '../components/common/PageHero'
import { Button } from '../components/common/Button'
import { SectionHeading } from '../components/common/SectionHeading'
import { InternshipProgram } from '../components/careers/InternshipProgram'
import { InternshipDomains } from '../components/careers/InternshipDomains'
import { WhyJoin, WhoCanApply, ApplicationProcess, CareersFaq } from '../components/careers/CareersSections'
import { InternshipApplicationForm } from '../components/forms/InternshipApplicationForm'
import { STIPEND_AMOUNT } from '../data/internships'

function HeroSummary() {
  const rows = [
    { label: 'Program length', value: '3–6 months' },
    { label: 'Months 1–3', value: 'Unpaid training' },
    { label: 'Months 4–6', value: `${STIPEND_AMOUNT} / month*` },
    { label: 'Domains', value: '6 tracks' },
  ]
  return (
    <div className="rounded-xl border border-line bg-white">
      <p className="eyebrow border-b border-line px-6 py-4 text-muted">Internship at a glance</p>
      <dl>
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline justify-between gap-4 border-b border-line px-6 py-4 last:border-b-0">
            <dt className="text-sm text-muted">{row.label}</dt>
            <dd className="text-right font-display font-semibold text-navy">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-line bg-canvas px-6 py-3 text-xs leading-relaxed text-muted">
        *Subject to successful completion of Phase 1 and performance evaluation.
      </p>
    </div>
  )
}

function ApplicationSection() {
  return (
    <section id="apply" className="bg-white py-24 lg:py-32" aria-labelledby="apply-heading">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Apply"
              title={<span id="apply-heading">Internship Application</span>}
              description="Tell us about yourself, the domain you are interested in, and what you hope to learn. Keep your resume ready as a PDF under 5 MB."
            />
            <ul className="mt-8 space-y-3 border-t border-line pt-6 text-sm text-muted">
              <li>Takes around 10 minutes to complete.</li>
              <li>GitHub and LinkedIn profiles are optional.</li>
              <li>Your information is used only to evaluate your application.</li>
            </ul>
          </div>
        </div>
        <div className="lg:col-span-8">
          <InternshipApplicationForm />
        </div>
      </div>
    </section>
  )
}

export default function Careers() {
  useDocumentMeta({
    title: 'Careers & Internships | ARTechLabs',
    description:
      'Join the ARTechLabs internship program: a structured 3–6 month journey in data analytics, Python, web, full stack, and software development. Phase 2 offers ₹25,000/month, subject to evaluation.',
  })

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Your Potential. Our Platform. A Future in Technology."
        description="At ARTechLabs, we believe the best way to learn technology is by working on meaningful projects. Explore opportunities to learn, contribute, and grow with our team."
        aside={<HeroSummary />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="#internship-program" size="lg" withArrow>
            View Internship Opportunities
          </Button>
          <Button href="#apply" size="lg" variant="outline">
            Apply Now
          </Button>
        </div>
      </PageHero>
      <WhyJoin />
      <InternshipProgram />
      <InternshipDomains />
      <WhoCanApply />
      <ApplicationProcess />
      <ApplicationSection />
      <CareersFaq />
    </>
  )
}
