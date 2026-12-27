import type { Result } from '../types'
import { inputErrors, normalizeInput } from './input'

export function validateLLPIN(original: string): Result {
  const normalized = normalizeInput(original)
  const errors = inputErrors(normalized)
  if (!errors.length) {
    if (/^[A-Z]{3}[0-9]{4}$/.test(normalized)) {
      errors.push({
        code: 'LLPIN_SEPARATOR',
        message:
          'Missing hyphen after the first three letters. Expected AAA-0001.',
      })
    } else if (normalized.length !== 8) {
      errors.push({
        code: 'LLPIN_LENGTH',
        message: `Expected 8 characters including the hyphen, received ${normalized.length}.`,
      })
    } else {
      if (!/^[A-Z]{3}$/.test(normalized.slice(0, 3)))
        errors.push({
          code: 'LLPIN_PREFIX',
          message: 'Positions 1–3 must be letters.',
        })
      if (normalized[3] !== '-')
        errors.push({
          code: 'LLPIN_SEPARATOR',
          message: 'Position 4 must be an ASCII hyphen (-).',
        })
      if (!/^[0-9]{4}$/.test(normalized.slice(4)))
        errors.push({
          code: 'LLPIN_SUFFIX',
          message: 'Positions 5–8 must be four digits.',
        })
    }
  }
  return {
    original,
    normalized,
    errors,
    warnings: [],
    entity: 'LLP',
    formatValid: errors.length === 0,
    details: null,
    registrationVerified: false,
  }
}
