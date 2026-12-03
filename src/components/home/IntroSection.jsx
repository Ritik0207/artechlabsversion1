import { Eyebrow } from '../common/SectionHeading'
import { Reveal } from '../common/Reveal'
import { capabilities } from '../../data/company'

export function IntroSection() {
  return (
    <section className="bg-white py-24 lg:py-32" aria-labelledby="intro-heading">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <Eyebrow className="mb-5">Who we are</Eyebrow>
          <h2 id="intro-heading" className="text-[2rem] leading-[1.12] font-bold text-navy sm:text-[2.5rem] lg:text-[2.875rem]">
            Technology That Moves Businesses Forward.
          </h2>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="text-xl leading-relaxed text-ink sm:text-2xl sm:leading-snug">
              We bring together data intelligence, software engineering, and digital strategy to help businesses solve
              complex challenges and build for the future.
            </p>
          </Reveal>

          <ol className="mt-14 border-t border-line">
            {capabilities.map((item, index) => (
              <Reveal
                as="li"
                key={item.number}
                delay={index * 80}
                className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 border-b border-line py-7 sm:grid-cols-[4rem_14rem_1fr] sm:items-baseline"
              >
                <span className="font-mono text-sm text-royal">{item.number}</span>
                <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                <p className="col-start-2 leading-relaxed text-muted sm:col-start-3">{item.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
