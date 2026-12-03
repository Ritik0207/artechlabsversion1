import { useEffect, useRef } from 'react'
import { CircleAlert, CircleCheck, FlaskConical, LoaderCircle } from 'lucide-react'
import { Button } from '../common/Button'
import { isApiConfigured } from '../../services/api'

export function DemoModeNotice({ subject = 'submissions' }) {
  if (isApiConfigured) return null
  return (
    <div className="flex items-start gap-3 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
      <FlaskConical aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <p>
        <span className="font-semibold">Preview mode.</span> This form validates your input but is not yet connected to a
        server, so {subject} are not sent or stored.
      </p>
    </div>
  )
}

export function SubmitError({ message }) {
  if (!message) return null
  return (
    <div role="alert" className="flex items-start gap-3 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <p>{message}</p>
    </div>
  )
}

export function SubmitButton({ isSubmitting, children, submittingLabel = 'Submitting…' }) {
  return (
    <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting} className="w-full sm:w-auto">
      {isSubmitting ? (
        <>
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
          {submittingLabel}
        </>
      ) : (
        children
      )}
    </Button>
  )
}

export function FormSuccess({ title, mode, liveMessage, demoMessage, onReset, resetLabel }) {
  const headingRef = useRef(null)
  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  const isDemo = mode !== 'live'

  return (
    <div className="flex flex-col items-start rounded-xl border border-line bg-white p-8 sm:p-10" role="status">
      <span className="flex size-12 items-center justify-center rounded-md bg-royal/10 text-royal">
        <CircleCheck aria-hidden="true" className="size-6" />
      </span>
      <h3 ref={headingRef} tabIndex={-1} className="mt-6 text-2xl font-bold text-navy focus:outline-none">
        {isDemo ? 'Form validated successfully' : title}
      </h3>
      <p className="mt-3 max-w-lg leading-relaxed text-muted">{isDemo ? demoMessage : liveMessage}</p>
      {isDemo && (
        <p className="mt-5 inline-flex items-center gap-2 rounded-sm border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-900">
          <FlaskConical aria-hidden="true" className="size-3.5" />
          Preview mode: nothing was sent or stored
        </p>
      )}
      <Button variant="outline" onClick={onReset} className="mt-8">
        {resetLabel}
      </Button>
    </div>
  )
}
