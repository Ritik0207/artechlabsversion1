import { Reveal } from './Reveal'
import { cn } from '../../utils/cn'

export function ProcessTimeline({ steps, tone = 'light', className }) {
  const dark = tone === 'dark'
  return (
    <ol className={cn('relative grid gap-0 lg:grid-cols-4 lg:gap-8', className)}>
      <span
        aria-hidden="true"
        className={cn('absolute top-5 right-0 left-0 hidden h-px lg:block', dark ? 'bg-white/15' : 'bg-line')}
      />
      {steps.map((step, index) => (
        <Reveal
          as="li"
          key={step.number}
          delay={index * 90}
          className="relative grid grid-cols-[2.5rem_1fr] gap-x-5 pb-10 last:pb-0 lg:block lg:pb-0"
        >
          {index < steps.length - 1 && (
            <span
              aria-hidden="true"
              className={cn('absolute top-10 bottom-0 left-5 w-px lg:hidden', dark ? 'bg-white/15' : 'bg-line')}
            />
          )}
          <span
            className={cn(
              'relative z-10 flex size-10 items-center justify-center rounded-md border font-mono text-sm font-medium',
              index === 0
                ? 'border-royal bg-royal text-white'
                : dark
                  ? 'border-white/20 bg-navy text-white'
                  : 'border-line bg-white text-navy',
            )}
          >
            {step.number}
          </span>
          <div className="lg:mt-8 lg:pr-4">
            <h3 className={cn('pt-2 text-lg font-bold lg:pt-0 lg:text-xl', dark ? 'text-white' : 'text-navy')}>{step.title}</h3>
            <p className={cn('mt-2 leading-relaxed', dark ? 'text-on-dark' : 'text-muted')}>{step.description}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  )
}
