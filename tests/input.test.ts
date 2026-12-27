import { it, expect } from 'vitest'
import {
  normalizeInput,
  detectEntityType,
  validateLLPIN,
  validateIdentifier,
} from '../src/core'
import { indiaYear } from '../src/utils/year'

it('uppercases ASCII only, keeping internal spaces and confusables', () => {
  expect(normalizeInput(' \taßı 0O\t ')).toBe('Aßı 0O')
})
it.each([
  ['aaa-0001', 'LLP'],
  ['AAA0001', 'LLP'],
  ['X74140DL2015OPC284935', 'Company'],
  ['u74140dl2015opc28493', 'Company'],
  ['???', 'Unknown'],
])('routes %s', (value, entity) => {
  expect(detectEntityType(value)).toBe(entity)
})
it('uses India midnight for the calendar boundary', () => {
  expect(indiaYear(new Date('2025-12-31T18:29:59Z'))).toBe(2025)
  expect(indiaYear(new Date('2025-12-31T18:30:00Z'))).toBe(2026)
})
it.each(['AAA-0001', ' aaa-0010\t'])(
  'accepts MCA list examples without decoding %s',
  (value) => {
    expect(validateLLPIN(value)).toMatchObject({
      formatValid: true,
      entity: 'LLP',
      details: null,
      registrationVerified: false,
      errors: [],
      original: value,
    })
  },
)
it.each([
  ['', 'EMPTY'],
  ['AAA0001', 'LLPIN_SEPARATOR'],
  ['AAA 0001', 'LLPIN_SEPARATOR'],
  ['A1A-0001', 'LLPIN_PREFIX'],
  ['AAA-000', 'LLPIN_LENGTH'],
  ['AAA-00001', 'LLPIN_LENGTH'],
  ['AAA-OO01', 'LLPIN_SUFFIX'],
  ['AAA–0001', 'NON_ASCII'],
  ['AAı-0001', 'NON_ASCII'],
  ['AAA-0001\u200b', 'NON_ASCII'],
  ['\u00a0AAA-0001', 'NON_ASCII'],
])('rejects %s', (value, code) => {
  expect(validateLLPIN(value).errors[0]?.code).toBe(code)
  expect(validateIdentifier(value, 2026).formatValid).toBe(false)
})

it('routes a truncated CIN with intact industry and state to a length error', () => {
  expect(validateIdentifier('U74140DL', 2026).errors[0]?.code).toBe(
    'CIN_LENGTH',
  )
})
