import { useRef } from 'react'
import { ChevronDown, CircleAlert, FileText, Upload, X } from 'lucide-react'
import { cn } from '../../utils/cn'
import { formatFileSize } from '../../utils/validation'

const controlBase =
  'block w-full rounded-md border bg-white px-3.5 text-[0.9375rem] text-ink placeholder:text-muted/70 transition-colors focus:outline-none focus:ring-3 disabled:bg-canvas'
const controlState = (error) =>
  error
    ? 'border-red-600 focus:border-red-600 focus:ring-red-600/15'
    : 'border-line hover:border-ink/25 focus:border-royal focus:ring-royal/15'

export function Field({ id, label, required, optional, hint, error, className, children }) {
  return (
    <div className={cn('flex flex-col', className)}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-sm font-medium text-ink">
        <span>
          {label}
          {required && (
            <span className="text-royal" aria-hidden="true">
              {' *'}
            </span>
          )}
        </span>
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-xs leading-relaxed text-muted">
          {hint}
        </p>
      )}
      <FieldError id={id} error={error} />
    </div>
  )
}

export function FieldError({ id, error }) {
  if (!error) return null
  return (
    <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-red-700" role="alert">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
      {error}
    </p>
  )
}

const describedBy = (id, error, hint) =>
  [error ? `${id}-error` : null, hint && !error ? `${id}-hint` : null].filter(Boolean).join(' ') || undefined

export function TextField({ label, required, optional, hint, error, className, type = 'text', ...props }) {
  return (
    <Field id={props.id} label={label} required={required} optional={optional} hint={hint} error={error} className={className}>
      <input
        type={type}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(props.id, error, hint)}
        className={cn(controlBase, controlState(error), 'h-12')}
        {...props}
      />
    </Field>
  )
}

export function TextAreaField({ label, required, optional, hint, error, className, rows = 5, ...props }) {
  return (
    <Field id={props.id} label={label} required={required} optional={optional} hint={hint} error={error} className={className}>
      <textarea
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(props.id, error, hint)}
        className={cn(controlBase, controlState(error), 'min-h-32 resize-y py-3 leading-relaxed')}
        {...props}
      />
    </Field>
  )
}

export function SelectField({ label, required, optional, hint, error, className, options, placeholder = 'Select an option', ...props }) {
  return (
    <Field id={props.id} label={label} required={required} optional={optional} hint={hint} error={error} className={className}>
      <div className="relative">
        <select
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(props.id, error, hint)}
          className={cn(controlBase, controlState(error), 'h-12 appearance-none pr-10', !props.value && 'text-muted')}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="text-ink">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
      </div>
    </Field>
  )
}

export function RadioCardGroup({ name, label, required, options, value, onChange, onBlur, error, className }) {
  return (
    <fieldset
      className={className}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${name}-error` : undefined}
    >
      <legend className="mb-2 text-sm font-medium text-ink">
        {label}
        {required && (
          <span className="text-royal" aria-hidden="true">
            {' *'}
          </span>
        )}
      </legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const checked = value === option.value
          return (
            <label
              key={option.value}
              className={cn(
                'flex cursor-pointer items-start gap-3 rounded-md border bg-white p-4 transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-royal/20',
                checked ? 'border-royal bg-royal/[0.03]' : error ? 'border-red-600' : 'border-line hover:border-ink/25',
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={onChange}
                onBlur={onBlur}
                required={required}
                className="mt-0.5 size-4 accent-royal"
              />
              <span>
                <span className="block font-display font-semibold text-navy">{option.label}</span>
                {option.description && <span className="mt-0.5 block text-xs text-muted">{option.description}</span>}
              </span>
            </label>
          )
        })}
      </div>
      <FieldError id={name} error={error} />
    </fieldset>
  )
}

export function FileField({ id, name, label, required, hint, error, file, onChange, onBlur, onClear, accept = 'application/pdf,.pdf' }) {
  const inputRef = useRef(null)

  const clear = () => {
    if (inputRef.current) inputRef.current.value = ''
    onClear()
  }

  return (
    <Field id={id} label={label} required={required} hint={hint} error={error}>
      <div
        className={cn(
          'relative rounded-md border border-dashed bg-white transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-royal/20',
          error ? 'border-red-600' : file ? 'border-royal' : 'border-line hover:border-ink/30',
        )}
      >
        {file ? (
          <div className="flex items-center gap-3 p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-mist text-royal">
              <FileText aria-hidden="true" className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-ink">{file.name}</span>
              <span className="block text-xs text-muted">{formatFileSize(file.size)}</span>
            </span>
            <button
              type="button"
              onClick={clear}
              className="relative z-10 inline-flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-canvas hover:text-ink"
              aria-label={`Remove ${file.name}`}
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 px-4 py-8 text-center">
            <Upload aria-hidden="true" className="size-5 text-royal" />
            <p className="text-sm text-ink">
              <span className="font-semibold text-royal">Choose a file</span> or drag it here
            </p>
            <p className="text-xs text-muted">PDF only, up to 5 MB</p>
          </div>
        )}
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="file"
          accept={accept}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error, hint)}
          className={cn('absolute inset-0 cursor-pointer opacity-0', file && 'pointer-events-none')}
          tabIndex={file ? -1 : 0}
        />
      </div>
    </Field>
  )
}

export function CheckboxField({ id, name, checked, onChange, onBlur, error, required, children }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-5 shrink-0 rounded-sm accent-royal"
        />
        <span>{children}</span>
      </label>
      <FieldError id={id} error={error} />
    </div>
  )
}
