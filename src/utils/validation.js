const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const URL_PATTERN = /^https?:\/\/[^\s.]+\.[^\s]{2,}$/i

export const MAX_RESUME_SIZE_MB = 5

export const isBlank = (value) =>
  value === undefined || value === null || (typeof value === 'string' && value.trim() === '')

export const isValidEmail = (value) => EMAIL_PATTERN.test(String(value).trim())

export const normalizePhone = (value) => String(value).replace(/[\s()-]/g, '')

// Accepts Indian mobile numbers (10 digits starting 6–9, optional +91 / 0 prefix)
// and international numbers in E.164 form (+ followed by 8–15 digits).
export const isValidPhone = (value) => {
  const phone = normalizePhone(value)
  if (/^(?:\+91|91|0)?[6-9]\d{9}$/.test(phone)) return true
  return /^\+[1-9]\d{7,14}$/.test(phone)
}

export const isValidUrl = (value) => URL_PATTERN.test(String(value).trim())

export const isValidProfileUrl = (value, host) => {
  if (!isValidUrl(value)) return false
  try {
    const { hostname } = new URL(String(value).trim())
    return hostname === host || hostname.endsWith(`.${host}`)
  } catch {
    return false
  }
}

export function validateFile(file, { accept = ['application/pdf'], extensions = ['.pdf'], maxSizeMb } = {}) {
  if (!file) return 'Please upload your resume as a PDF.'
  const name = file.name.toLowerCase()
  const typeOk = accept.includes(file.type) || extensions.some((ext) => name.endsWith(ext))
  if (!typeOk) return 'Only PDF files are accepted.'
  if (maxSizeMb && file.size > maxSizeMb * 1024 * 1024) {
    return `File is too large. Maximum size is ${maxSizeMb} MB.`
  }
  if (file.size === 0) return 'The selected file appears to be empty.'
  return null
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
