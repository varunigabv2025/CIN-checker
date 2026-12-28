import type { Result, Row } from '../types'
import { detectEntityType, inputErrors, normalizeInput } from './input'
import { validateCIN } from './cin'
import { validateLLPIN } from './llpin'

export function validateIdentifier(
  original: string,
  currentYear: number,
): Result {
  switch (detectEntityType(original)) {
    case 'Company':
      return validateCIN(original, currentYear)
    case 'LLP':
      return validateLLPIN(original)
    default: {
      const normalized = normalizeInput(original)
      const errors = inputErrors(normalized)
      if (!errors.length)
        errors.push({
          code: 'UNKNOWN_IDENTIFIER',
          message: 'Expected a 21-character CIN or an LLPIN such as AAA-0001.',
        })
      return {
        original,
        normalized,
        entity: 'Unknown',
        formatValid: false,
        errors,
        warnings: [],
        registrationVerified: false,
        details: null,
      }
    }
  }
}

export function detectDuplicate(
  firstLines: Map<string, number>,
  normalized: string,
  lineNumber: number,
): number | null {
  const first = firstLines.get(normalized)
  if (first !== undefined) return first
  firstLines.set(normalized, lineNumber)
  return null
}

export const splitLines = (text: string) => text.split(/\r\n|\r|\n/)
export const isNonblank = (line: string) => /[^ \t]/.test(line)

export function processBatch(text: string, currentYear: number): Row[] {
  const rows: Row[] = []
  const seen = new Map<string, number>()
  const lines = splitLines(text)
  for (const [index, original] of lines.entries()) {
    if (!isNonblank(original)) continue
    const lineNumber = index + 1
    const result = validateIdentifier(original, currentYear)
    const duplicateOf = detectDuplicate(seen, result.normalized, lineNumber)
    rows.push({ ...result, lineNumber, duplicateOf })
  }
  return rows
}
