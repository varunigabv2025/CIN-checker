import { states, secondaryOnly } from '../data/states'
import { companyTypes } from '../data/companyTypes'
import type {
  CompanyDetails,
  ErrorCode,
  Issue,
  Result,
  WarningCode,
} from '../types'
import { inputErrors, normalizeInput } from './input'

// Local plausibility policy. No official minimum CIN year was established.
export const MIN_YEAR = 1850

function segments(value: string) {
  return {
    listing: value.slice(0, 1),
    industryCode: value.slice(1, 6),
    stateCode: value.slice(6, 8),
    year: value.slice(8, 12),
    companyTypeCode: value.slice(12, 15),
    registrationNumber: value.slice(15),
  }
}

function decodeSegments(fields: ReturnType<typeof segments>): CompanyDetails {
  return {
    ...fields,
    listing: fields.listing === 'L' ? 'Listed' : 'Unlisted',
    year: Number(fields.year),
    state: states[fields.stateCode] ?? null,
    companyType: companyTypes[fields.companyTypeCode] ?? null,
  }
}

export function validateCIN(original: string, currentYear: number): Result {
  if (
    !Number.isInteger(currentYear) ||
    currentYear < MIN_YEAR ||
    currentYear > 9999
  )
    throw new RangeError('Supply a four-digit calendar year from 1850 onward.')
  const normalized = normalizeInput(original)
  const errors: Issue<ErrorCode>[] = inputErrors(normalized)
  const warnings: Issue<WarningCode>[] = []
  const base = {
    original,
    normalized,
    errors,
    warnings,
    entity: 'Company',
    registrationVerified: false,
  } as const
  const failure = { ...base, formatValid: false, details: null } as const
  if (errors.length) return failure
  if (normalized.length !== 21) {
    errors.push({
      code: 'CIN_LENGTH',
      message: `Expected 21 characters, received ${normalized.length}.`,
    })
    return failure
  }

  const f = segments(normalized)
  if (!/^[LU]$/.test(f.listing))
    errors.push({
      code: 'LISTING',
      message: 'Position 1 must be L (listed) or U (unlisted).',
    })
  if (!/^[0-9]{5}$/.test(f.industryCode))
    errors.push({
      code: 'INDUSTRY_DIGITS',
      message: 'Industry code at positions 2–6 must be five digits.',
    })
  if (!/^[A-Z]{2}$/.test(f.stateCode))
    errors.push({
      code: 'STATE_LETTERS',
      message: 'State code at positions 7–8 must be two letters.',
    })
  else if (!Object.hasOwn(states, f.stateCode))
    warnings.push({
      code: 'UNKNOWN_STATE',
      message: `No local mapping for state code ${f.stateCode}. Check MCA records.`,
    })
  else if (secondaryOnly.has(f.stateCode))
    warnings.push({
      code: 'SECONDARY_STATE',
      message: `Only a secondary source supports ${f.stateCode}. Confirm the state with MCA.`,
    })

  if (!/^[0-9]{4}$/.test(f.year))
    errors.push({
      code: 'YEAR_DIGITS',
      message: 'Year at positions 9–12 must be four digits.',
    })
  else if (Number(f.year) < MIN_YEAR || Number(f.year) > currentYear)
    errors.push({
      code: 'YEAR_RANGE',
      message: `This checker accepts years from ${MIN_YEAR} through ${currentYear}. The lower limit is a local policy. Check earlier records with MCA.`,
    })

  if (!/^[A-Z]{3}$/.test(f.companyTypeCode))
    errors.push({
      code: 'TYPE_LETTERS',
      message: 'Company type at positions 13–15 must be three letters.',
    })
  else if (!Object.hasOwn(companyTypes, f.companyTypeCode))
    warnings.push({
      code: 'UNKNOWN_TYPE',
      message: `Unknown company type ${f.companyTypeCode}. Check MCA records.`,
    })
  else if (f.companyTypeCode === 'FLC')
    warnings.push({
      code: 'AMBIGUOUS_TYPE',
      message:
        'Official references disagree on FLC. Confirm the classification with MCA.',
    })

  if (!/^[0-9]{6}$/.test(f.registrationNumber))
    errors.push({
      code: 'REGISTRATION_DIGITS',
      message: 'Registration number at positions 16–21 must be six digits.',
    })
  if (errors.length) return failure
  return { ...base, formatValid: true, details: decodeSegments(f) }
}

// Safe standalone entry point. Use validateCIN for diagnostics as well.
export function decodeCIN(
  input: string,
  currentYear: number,
): CompanyDetails | null {
  return validateCIN(input, currentYear).details
}
