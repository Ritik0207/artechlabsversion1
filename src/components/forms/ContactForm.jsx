import { useForm } from '../../hooks/useForm'
import { contactInitialValues, validateContact } from '../../utils/formSchemas'
import { submitContactEnquiry } from '../../services/api'
import { services } from '../../data/services'
import { budgetOptions } from '../../data/company'
import { SelectField, TextAreaField, TextField } from './FormFields'
import { DemoModeNotice, FormSuccess, SubmitButton, SubmitError } from './FormStatus'

const serviceOptions = [
  ...services.map((service) => ({ value: service.id, label: service.title })),
  { value: 'consulting', label: 'Technology Consulting' },
  { value: 'other', label: 'Other / Not sure yet' },
]

export function ContactForm() {
  const { fieldProps, handleSubmit, status, result, submitError, isSubmitting, formRef, reset } = useForm({
    initialValues: contactInitialValues,
    validate: validateContact,
    onSubmit: submitContactEnquiry,
  })

  if (status === 'success') {
    return (
      <FormSuccess
        title="Thank you for reaching out"
        mode={result?.mode}
        liveMessage="We have received your enquiry. A member of our team will review your requirements and get back to you."
        demoMessage="All fields passed validation. Once the enquiry service is connected, this form will deliver your message to the ARTechLabs team."
        onReset={reset}
        resetLabel="Send another enquiry"
      />
    )
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="rounded-xl border border-line bg-white p-6 sm:p-10">
      <div className="mb-8 flex flex-col gap-4">
        <p className="text-sm text-muted">
          Fields marked <span className="text-royal">*</span> are required.
        </p>
        <DemoModeNotice subject="enquiries" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Full Name" required autoComplete="name" {...fieldProps('fullName')} />
        <TextField label="Business Email" type="email" required autoComplete="email" inputMode="email" {...fieldProps('email')} />
        <TextField label="Phone Number" type="tel" required autoComplete="tel" inputMode="tel" {...fieldProps('phone')} />
        <TextField label="Company Name" optional autoComplete="organization" {...fieldProps('company')} />
        <SelectField label="Service Required" required options={serviceOptions} placeholder="Choose a service" {...fieldProps('service')} />
        <SelectField label="Project Budget" optional options={budgetOptions} placeholder="Select a range" {...fieldProps('budget')} />
        <TextAreaField
          label="Project Details"
          required
          rows={6}
          placeholder="Describe your goals, current challenges, and any timelines you are working towards."
          className="sm:col-span-2"
          {...fieldProps('details')}
        />
      </div>

      <div className="mt-8 flex flex-col gap-6 border-t border-line pt-8">
        <SubmitError message={status === 'error' ? submitError : ''} />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-muted sm:max-w-sm">
            Your details are used only to respond to this enquiry.
          </p>
          <SubmitButton isSubmitting={isSubmitting} submittingLabel="Sending…">
            Send Enquiry
          </SubmitButton>
        </div>
      </div>
    </form>
  )
}
