import { SectionHeading } from '../common/SectionHeading'
import { ProcessTimeline } from '../common/ProcessTimeline'
import { approachSteps } from '../../data/company'

export function ApproachSection() {
  return (
    <section className="border-y border-line bg-white py-24 lg:py-32" aria-labelledby="approach-heading">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            eyebrow="Our approach"
            title={<span id="approach-heading">From Understanding the Problem to Delivering the Solution.</span>}
            className="lg:col-span-8"
          />
          <p className="leading-relaxed text-muted lg:col-span-4">
            A clear, repeatable process keeps every engagement focused on the outcome, with shared visibility at each
            stage.
          </p>
        </div>
        <ProcessTimeline steps={approachSteps} className="mt-16 lg:mt-20" />
      </div>
    </section>
  )
}
