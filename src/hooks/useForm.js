import { useCallback, useRef, useState } from 'react'

export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')
  const [submitError, setSubmitError] = useState('')
  const [result, setResult] = useState(null)
  const formRef = useRef(null)

  const setFieldValue = useCallback(
    (name, value) => {
      setValues((prev) => {
        const next = { ...prev, [name]: value }
        setErrors((prevErrors) => {
          if (!prevErrors[name] && !touched[name]) return prevErrors
          const nextErrors = validate(next)
          return { ...prevErrors, [name]: nextErrors[name] }
        })
        return next
      })
    },
    [validate, touched],
  )

  const handleChange = useCallback(
    (event) => {
      const { name, type, value, checked, files } = event.target
      if (type === 'checkbox') setFieldValue(name, checked)
      else if (type === 'file') setFieldValue(name, files?.[0] ?? null)
      else setFieldValue(name, value)
    },
    [setFieldValue],
  )

  const handleBlur = useCallback(
    (event) => {
      const { name } = event.target
      setTouched((prev) => ({ ...prev, [name]: true }))
      setValues((current) => {
        const nextErrors = validate(current)
        setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
        return current
      })
    },
    [validate],
  )

  const focusFirstError = (fieldErrors) => {
    const firstName = Object.keys(fieldErrors)[0]
    if (!firstName || !formRef.current) return
    const field = formRef.current.querySelector(`[name="${firstName}"]`)
    field?.focus({ preventScroll: true })
    field?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const fieldErrors = Object.fromEntries(Object.entries(validate(values)).filter(([, v]) => v))
    setErrors(fieldErrors)
    setTouched(Object.fromEntries(Object.keys(values).map((key) => [key, true])))

    if (Object.keys(fieldErrors).length > 0) {
      focusFirstError(fieldErrors)
      return
    }

    setStatus('submitting')
    setSubmitError('')
    try {
      const response = await onSubmit(values)
      setResult(response)
      setStatus('success')
    } catch (error) {
      setSubmitError(error?.message || 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  const reset = () => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setStatus('idle')
    setSubmitError('')
    setResult(null)
  }

  const fieldProps = (name) => ({
    name,
    id: name,
    value: values[name] ?? '',
    onChange: handleChange,
    onBlur: handleBlur,
    error: touched[name] ? errors[name] : undefined,
  })

  return {
    values,
    errors,
    status,
    submitError,
    result,
    formRef,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
    fieldProps,
    reset,
    isSubmitting: status === 'submitting',
  }
}
