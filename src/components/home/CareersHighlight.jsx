import { Info } from 'lucide-react'
import { Button } from '../common/Button'
import { Eyebrow } from '../common/SectionHeading'
import { Reveal } from '../common/Reveal'
import { internshipPhases, progressionNotice } from '../../data/internships'

export function CareersHighlight() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white lg:py-32" aria-labelledby="careers-highlight-heading">
      <div aria-hidden="true" className="grid-lines-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-page relative grid gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow tone="light" className="mb-5">Careers · Internships</Eyebrow>
          <h2 id="careers-highlight-heading" className="text-[2rem] leading-[1.12] font-bold sm:text-[2.5rem] lg:text-[2.875rem]">
            Start Your Technology Career With ARTechLabs.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-on-dark">
            We believe in developing future technology professionals through practical experience, real-world
            projects, and structured learning opportunities.
          </p>
          <Button to="/careers" variant="light" size="lg" withArrow className="mt-10">
            Explore Internship Opportunities
          </Button>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <div className="rounded-xl border border-white/12 bg-navy-800/70">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/10 px-6 py-5 sm:px-8">
              <h3 className="text-lg font-bold">Structured Internship Program</h3>
              <p className="text-sm text-on-dark">
                Duration <span className="ml-1 font-display font-semibold text-white">3–6 Months</span>
              </p>
            </div>

            <ol className="grid sm:grid-cols-2">
              {internshipPhases.map((phase, index) => (
                <li
                  key={phase.id}
                  className={index === 0 ? 'border-b border-white/10 p-6 sm:border-r sm:border-b-0 sm:p-8' : 'p-6 sm:p-8'}
                >
                  <p className="eyebrow text-electric">
                    {phase.label} · {phase.months}
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold">{phase.title}</p>
                  <p className="mt-7 font-display text-[2.5rem] leading-none font-extrabold tracking-tight">
                    {phase.compensation}
                  </p>
                  <p className="mt-2 text-sm text-on-dark">{phase.compensationNote}</p>
                  <p className="mt-6 text-sm leading-relaxed text-on-dark">
                    {index === 0
                      ? 'First 3 months of unpaid training and internship to build your technical foundation.'
                      : 'Next 3 months as a paid intern, subject to successful completion of Phase 1 and performance evaluation.'}
                  </p>
                </li>
              ))}
            </ol>

            <p className="flex items-start gap-3 border-t border-white/10 px-6 py-5 text-sm leading-relaxed text-on-dark sm:px-8">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-electric" />
              {progressionNotice}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
