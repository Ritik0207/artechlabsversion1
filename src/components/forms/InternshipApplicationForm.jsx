import { useForm } from '../../hooks/useForm'
import { applicationInitialValues, validateApplication } from '../../utils/formSchemas'
import { submitInternshipApplication } from '../../services/api'
import { domainOptions, durationOptions, qualificationOptions } from '../../data/internships'
import { CheckboxField, FileField, RadioCardGroup, SelectField, TextAreaField, TextField } from './FormFields'
import { DemoModeNotice, FormSuccess, SubmitButton, SubmitError } from './FormStatus'

function FormGroup({ title, step, children }) {
  return (
    <fieldset className="border-t border-line pt-8 first:border-t-0 first:pt-0">
      <legend className="mb-6 flex items-center gap-3 font-display text-base font-bold text-navy">
        <span className="font-mono text-xs font-medium text-royal">{step}</span>
        {title}
      </legend>
      <div className="grid gap-6 sm:grid-cols-2">{children}</div>
    </fieldset>
  )
}

export function InternshipApplicationForm() {
  const form = useForm({
    initialValues: applicationInitialValues,
    validate: validateApplication,
    onSubmit: submitInternshipApplication,
  })
  const { fieldProps, values, handleSubmit, handleChange, handleBlur, setFieldValue, status, result, submitError, isSubmitting, formRef, reset } = form

  if (status === 'success') {
    return (
      <FormSuccess
        title="Application received"
        mode={result?.mode}
        liveMessage="Thank you for applying. Our team will review your application, and shortlisted candidates will be contacted for the next step."
        demoMessage="All fields passed validation. Once the application service is connected, this form will submit your details and resume to the ARTechLabs team."
        onReset={reset}
        resetLabel="Submit another application"
      />
    )
  }

  const error = (name) => fieldProps(name).error

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="rounded-xl border border-line bg-white p-6 sm:p-10" aria-describedby="application-form-note">
      <div className="mb-10 flex flex-col gap-4">
        <p id="application-form-note" className="text-sm text-muted">
          Fields marked <span className="text-royal">*</span> are required.
        </p>
        <DemoModeNotice subject="applications" />
      </div>

      <div className="flex flex-col gap-10">
        <FormGroup step="01" title="Personal details">
          <TextField label="Full Name" required autoComplete="name" className="sm:col-span-2" {...fieldProps('fullName')} />
          <TextField label="Email Address" type="email" required autoComplete="email" inputMode="email" {...fieldProps('email')} />
          <TextField
            label="Mobile Number"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 98765 43210"
            {...fieldProps('phone')}
          />
        </FormGroup>

        <FormGroup step="02" title="Education">
          <TextField label="College / University" required autoComplete="organization" className="sm:col-span-2" {...fieldProps('college')} />
          <SelectField label="Current Qualification" required options={qualificationOptions} {...fieldProps('qualification')} />
          <TextField
            label="Graduation Year"
            required
            inputMode="numeric"
            maxLength={4}
            placeholder="YYYY"
            {...fieldProps('graduationYear')}
          />
        </FormGroup>

        <FormGroup step="03" title="Internship preferences">
          <SelectField
            label="Internship Domain"
            required
            options={domainOptions}
            placeholder="Choose a domain"
            className="sm:col-span-2"
            {...fieldProps('domain')}
          />
          <RadioCardGroup
            name="duration"
            label="Preferred Internship Duration"
            required
            options={durationOptions}
            value={values.duration}
            onChange={handleChange}
            onBlur={handleBlur}
            error={error('duration')}
            className="sm:col-span-2"
          />
        </FormGroup>

        <FormGroup step="04" title="Skills & profiles">
          <TextAreaField
            label="Technical Skills"
            required
            rows={3}
            placeholder="e.g. Python, SQL, React, Excel, Git"
            hint="List the languages, tools, and technologies you are familiar with."
            className="sm:col-span-2"
            {...fieldProps('skills')}
          />
          <TextField label="GitHub Profile" type="url" optional inputMode="url" placeholder="https://github.com/username" {...fieldProps('github')} />
          <TextField
            label="LinkedIn Profile"
            type="url"
            optional
            inputMode="url"
            placeholder="https://www.linkedin.com/in/username"
            {...fieldProps('linkedin')}
          />
          <div className="sm:col-span-2">
            <FileField
              id="resume"
              name="resume"
              label="Resume Upload"
              required
              file={values.resume}
              onChange={handleChange}
              onBlur={handleBlur}
              onClear={() => setFieldValue('resume', null)}
              error={error('resume')}
            />
          </div>
        </FormGroup>

        <FormGroup step="05" title="Motivation">
          <TextAreaField
            label="Why do you want to join ARTechLabs?"
            required
            rows={6}
            hint="Tell us what interests you about technology and what you hope to learn (minimum 50 characters)."
            className="sm:col-span-2"
            {...fieldProps('motivation')}
          />
        </FormGroup>

        <div className="flex flex-col gap-6 border-t border-line pt-8">
          <CheckboxField
            id="consent"
            name="consent"
            checked={values.consent}
            onChange={handleChange}
            onBlur={handleBlur}
            error={error('consent')}
            required
          >
            I consent to ARTechLabs collecting and processing the personal information and resume I have provided for the
            purpose of evaluating my internship application.
            <span className="text-royal" aria-hidden="true">
              {' *'}
            </span>
          </CheckboxField>

          <SubmitError message={status === 'error' ? submitError : ''} />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-muted sm:max-w-sm">
              Submitting an application does not guarantee selection. Shortlisted candidates will be contacted for the
              next step.
            </p>
            <SubmitButton isSubmitting={isSubmitting} submittingLabel="Submitting application…">
              Submit Application
            </SubmitButton>
          </div>
        </div>
      </div>
    </form>
  )
}
