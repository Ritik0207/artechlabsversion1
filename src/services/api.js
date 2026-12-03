// Form submission client. When VITE_API_BASE_URL is not set, forms run in demo mode:
// data is validated in the browser but never transmitted or stored anywhere.
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')

export const isApiConfigured = API_BASE_URL.length > 0

export const endpoints = {
  internshipApplication: '/applications/internship',
  contactEnquiry: '/enquiries/contact',
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function request(path, { body, headers } = {}) {
  if (!isApiConfigured) {
    await wait(900)
    return { mode: 'demo' }
  }

  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: { Accept: 'application/json', ...headers },
      body,
    })
  } catch {
    throw new ApiError('We could not reach the server. Check your connection and try again.', 0)
  }

  if (!response.ok) {
    let message = 'Something went wrong while submitting. Please try again.'
    try {
      const data = await response.json()
      if (data?.message) message = data.message
    } catch {
      // Non-JSON error bodies fall back to the generic message.
    }
    throw new ApiError(message, response.status)
  }

  const data = await response.json().catch(() => ({}))
  return { mode: 'live', data }
}

export function submitInternshipApplication(values) {
  const formData = new FormData()
  Object.entries(values).forEach(([key, value]) => {
    if (value === null || value === undefined || value === '') return
    formData.append(key, typeof value === 'boolean' ? String(value) : value)
  })
  return request(endpoints.internshipApplication, { body: formData })
}

export function submitContactEnquiry(values) {
  return request(endpoints.contactEnquiry, {
    body: JSON.stringify(values),
    headers: { 'Content-Type': 'application/json' },
  })
}
