import type { Entity, ErrorCode, Issue } from '../types'

export function normalizeInput(original: string): string {
  let start = 0,
    end = original.length
  while (start < end && /[ \t]/.test(original.charAt(start))) start++
  while (end > start && /[ \t]/.test(original.charAt(end - 1))) end--
  return original.slice(start, end).replace(/[a-z]/g, (c) => c.toUpperCase())
}

export function inputErrors(value: string): Issue<ErrorCode>[] {
  if (!value) return [{ code: 'EMPTY', message: 'Enter a CIN or LLPIN.' }]
  if (/[^\x00-\x7f]/.test(value)) {
    return [
      {
        code: 'NON_ASCII',
        message:
          'Unexpected Unicode character. Check for lookalikes or invisible spaces.',
      },
    ]
  }
  return []
}

// This is a routing hint, including for invalid inputs.
export function detectEntityType(input: string): Entity {
  const value = normalizeInput(input)
  if (value.length === 21) return 'Company'
  if (
    /^.[0-9]{5}[A-Z]{2}/.test(value) ||
    (value.length > 10 && /^[LU][0-9]/.test(value))
  )
    return 'Company'
  if (
    value.includes('-') ||
    /^[A-Z]{3}[^A-Z]/.test(value) ||
    value.length === 8
  )
    return 'LLP'
  if (/^[LU][0-9]/.test(value)) return 'Company'
  return 'Unknown'
}
