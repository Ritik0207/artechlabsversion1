import { Button } from './Button'
import { Reveal } from './Reveal'

export function CtaSection({
  title = "Have a Challenge? Let's Build the Solution.",
  description = 'Whether you need better insights from your data or a powerful digital platform, ARTechLabs is ready to help.',
  ctaLabel = 'Start a Conversation',
  ctaTo = '/contact',
}) {
  return (
    <section className="bg-white py-24 lg:py-28" aria-labelledby="cta-heading">
      <div className="container-page">
        <Reveal className="grid gap-10 border-y border-line py-14 lg:grid-cols-12 lg:items-center lg:py-16">
          <div className="lg:col-span-8">
            <h2 id="cta-heading" className="text-[2rem] leading-[1.1] font-bold text-navy sm:text-[2.75rem] lg:text-[3.25rem]">
              {title}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Button to={ctaTo} size="lg" withArrow className="w-full sm:w-auto">
              {ctaLabel}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
