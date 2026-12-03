import {
  isBlank,
  isValidEmail,
  isValidPhone,
  isValidProfileUrl,
  validateFile,
  MAX_RESUME_SIZE_MB,
} from './validation'

const currentYear = new Date().getFullYear()

export const applicationInitialValues = {
  fullName: '',
  email: '',
  phone: '',
  college: '',
  qualification: '',
  graduationYear: '',
  domain: '',
  duration: '',
  skills: '',
  github: '',
  linkedin: '',
  resume: null,
  motivation: '',
  consent: false,
}

export function validateApplication(values) {
  const errors = {}

  if (isBlank(values.fullName)) errors.fullName = 'Please enter your full name.'
  else if (values.fullName.trim().length < 2) errors.fullName = 'Name must be at least 2 characters.'

  if (isBlank(values.email)) errors.email = 'Please enter your email address.'
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address, e.g. name@example.com.'

  if (isBlank(values.phone)) errors.phone = 'Please enter your mobile number.'
  else if (!isValidPhone(values.phone)) errors.phone = 'Enter a valid 10-digit mobile number, or include your country code.'

  if (isBlank(values.college)) errors.college = 'Please enter your college or university.'
  if (isBlank(values.qualification)) errors.qualification = 'Please select your current qualification.'

  if (isBlank(values.graduationYear)) errors.graduationYear = 'Please enter your graduation year.'
  else {
    const year = Number(values.graduationYear)
    if (!/^\d{4}$/.test(values.graduationYear) || year < currentYear - 10 || year > currentYear + 6) {
      errors.graduationYear = `Enter a year between ${currentYear - 10} and ${currentYear + 6}.`
    }
  }

  if (isBlank(values.domain)) errors.domain = 'Please choose an internship domain.'
  if (isBlank(values.duration)) errors.duration = 'Please choose your preferred duration.'

  if (isBlank(values.skills)) errors.skills = 'Please list your technical skills.'

  if (!isBlank(values.github) && !isValidProfileUrl(values.github, 'github.com')) {
    errors.github = 'Enter a full GitHub URL, e.g. https://github.com/username.'
  }
  if (!isBlank(values.linkedin) && !isValidProfileUrl(values.linkedin, 'linkedin.com')) {
    errors.linkedin = 'Enter a full LinkedIn URL, e.g. https://www.linkedin.com/in/username.'
  }

  const fileError = validateFile(values.resume, { maxSizeMb: MAX_RESUME_SIZE_MB })
  if (fileError) errors.resume = fileError

  if (isBlank(values.motivation)) errors.motivation = 'Please tell us why you want to join ARTechLabs.'
  else if (values.motivation.trim().length < 50) {
    errors.motivation = 'Please write at least 50 characters so we can understand your motivation.'
  }

  if (!values.consent) errors.consent = 'Please confirm your consent to continue.'

  return errors
}

export const contactInitialValues = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  details: '',
}

export function validateContact(values) {
  const errors = {}

  if (isBlank(values.fullName)) errors.fullName = 'Please enter your full name.'
  if (isBlank(values.email)) errors.email = 'Please enter your business email.'
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address, e.g. name@company.com.'

  if (isBlank(values.phone)) errors.phone = 'Please enter your phone number.'
  else if (!isValidPhone(values.phone)) errors.phone = 'Enter a valid phone number, including country code if outside India.'

  if (isBlank(values.service)) errors.service = 'Please select the service you need.'

  if (isBlank(values.details)) errors.details = 'Please describe your project.'
  else if (values.details.trim().length < 30) errors.details = 'Please add a little more detail (at least 30 characters).'

  return errors
}
