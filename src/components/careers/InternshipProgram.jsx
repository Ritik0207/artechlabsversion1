import { Check, Info } from 'lucide-react'
import { Eyebrow } from '../common/SectionHeading'
import { Reveal } from '../common/Reveal'
import { internshipPhases, progressionNotice } from '../../data/internships'
import { cn } from '../../utils/cn'

function PhaseColumn({ phase, featured }) {
  return (
    <article
      aria-labelledby={`${phase.id}-title`}
      className={cn('relative flex flex-col p-7 sm:p-10', featured ? 'bg-white text-ink' : 'bg-navy-800/60 text-white')}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className={cn('eyebrow', featured ? 'text-royal' : 'text-electric')}>{phase.label}</p>
        <p className={cn('rounded-sm border px-2.5 py-1 font-mono text-xs', featured ? 'border-line text-muted' : 'border-white/15 text-white/70')}>
          {phase.months}
        </p>
      </div>

      <h3 id={`${phase.id}-title`} className={cn('mt-5 text-2xl font-bold sm:text-[1.75rem]', featured ? 'text-navy' : 'text-white')}>
        {phase.title}
      </h3>

      <dl className={cn('mt-8 grid grid-cols-2 border-y py-6', featured ? 'border-line' : 'border-white/10')}>
        <div>
          <dt className={cn('text-xs font-medium tracking-wide uppercase', featured ? 'text-muted' : 'text-white/50')}>Duration</dt>
          <dd className={cn('mt-2 font-display text-lg font-semibold', featured ? 'text-navy' : 'text-white')}>{phase.duration}</dd>
        </div>
        <div className={cn('border-l pl-6', featured ? 'border-line' : 'border-white/10')}>
          <dt className={cn('text-xs font-medium tracking-wide uppercase', featured ? 'text-muted' : 'text-white/50')}>Compensation</dt>
          <dd className="mt-2">
            <span className={cn('font-display font-extrabold tracking-tight', featured ? 'text-[2.25rem] leading-none text-royal sm:text-[2.75rem]' : 'text-lg text-white')}>
              {phase.compensation}
            </span>
            <span className={cn('mt-1 block text-sm', featured ? 'text-muted' : 'text-white/60')}>{phase.compensationNote}</span>
          </dd>
        </div>
      </dl>

      <p className={cn('mt-7 leading-relaxed', featured ? 'text-muted' : 'text-on-dark')}>{phase.description}</p>

      <div className="mt-8">
        <p className={cn('eyebrow', featured ? 'text-navy' : 'text-white/70')}>Focus areas</p>
        <ul className="mt-4 grid gap-2.5">
          {phase.focusAreas.map((area) => (
            <li key={area} className={cn('flex items-start gap-2.5 text-[0.9375rem]', featured ? 'text-ink' : 'text-on-dark')}>
              <Check aria-hidden="true" className={cn('mt-0.5 size-4 shrink-0', featured ? 'text-royal' : 'text-electric')} />
              {area}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function InternshipProgram() {
  const [phaseOne, phaseTwo] = internshipPhases

  return (
    <section id="internship-program" className="relative overflow-hidden bg-navy py-24 text-white lg:py-32" aria-labelledby="program-heading">
      <div aria-hidden="true" className="grid-lines-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-page relative">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow tone="light" className="mb-5">The program</Eyebrow>
            <h2 id="program-heading" className="text-[2.25rem] leading-[1.08] font-extrabold sm:text-5xl lg:text-[3.5rem]">
              ARTechLabs Internship Program
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-on-dark sm:text-xl">
              A structured 3–6 month journey from learning to professional contribution.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-14" aria-hidden="true">
          <div className="grid grid-cols-6 gap-1.5">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i}>
                <div className={cn('h-1.5 rounded-full', i < 3 ? 'bg-white/25' : 'bg-electric')} />
                <p className={cn('mt-3 font-mono text-[0.6875rem] sm:text-xs', i < 3 ? 'text-white/50' : 'text-electric')}>
                  <span className="hidden sm:inline">Month </span>
                  <span className="sm:hidden">M</span>
                  {i + 1}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="mt-8 grid overflow-hidden rounded-xl border border-white/12 lg:grid-cols-2">
          <PhaseColumn phase={phaseOne} />
          <PhaseColumn phase={phaseTwo} featured />
        </Reveal>

        <Reveal
          as="div"
          className="mt-6 flex items-start gap-4 rounded-xl border border-electric/40 bg-electric/10 p-5 sm:p-6"
          role="note"
        >
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-electric" />
          <p className="leading-relaxed text-white">
            <span className="font-semibold">Important: </span>
            {progressionNotice}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
