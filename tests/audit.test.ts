import { expect, it } from 'vitest'
import {
  processBatch,
  validateIdentifier,
  validateLLPIN,
  validateCIN,
} from '../src/core'
import { indiaYear } from '../src/utils/year'
import { csvCell, toCSV } from '../src/utils/export'

// Synthetic fixtures only, no claim of registration. ASI §3.3.3 and CAG
// Annexure XXII give the meanings. FLC is deliberately unresolved.
const types: [string, string | null][] = [
  ['PLC', 'Public limited company'],
  ['PTC', 'Private limited company'],
  ['OPC', 'One person company'],
  ['GOI', 'Union government company'],
  ['SGC', 'State government company'],
  ['NPL', 'Not-for-profit company'],
  ['FTC', 'Foreign-linked private limited company'],
  ['FLC', null],
  ['ULL', 'Public company with unlimited liability'],
  ['ULT', 'Private company with unlimited liability'],
  ['GAP', 'Public association'],
  ['GAT', 'Private association'],
]
it.each(types)('reads %s in positions 13–15', (code, label) => {
  const r = validateIdentifier('U00001MH2012' + code + '000007', 2026)
  expect(r.details).toEqual({
    listing: 'Unlisted',
    industryCode: '00001',
    state: 'Maharashtra',
    stateCode: 'MH',
    year: 2012,
    companyTypeCode: code,
    companyType: label,
    registrationNumber: '000007',
  })
  expect(r.warnings.map((x) => x.code)).toEqual(
    code === 'FLC' ? ['AMBIGUOUS_TYPE'] : [],
  )
  expect(r.registrationVerified).toBe(false)
})
it.each([
  ['L00000TN2026PLC000000', 'Listed', 'Tamil Nadu'],
  ['U00001TZ2000PTC000001', 'Unlisted', 'Tamil Nadu'],
  ['U99999PN2009SGC999999', 'Unlisted', 'Maharashtra'],
  ['U12345DD1998NPL123456', 'Unlisted', 'Daman and Diu'],
  ['U12345DN1988GOI123456', 'Unlisted', 'Dadra and Nagar Haveli'],
  ['U12345OR2020PTC123456', 'Unlisted', 'Odisha'],
])('retains recorded geography for %s', (value, listing, state) => {
  expect(validateCIN(value, 2026)).toMatchObject({
    formatValid: true,
    details: { listing, state },
  })
})
it.each([
  ['U12345ZZ2020PLC000123', 'UNKNOWN_STATE'],
  ['U12345MH2020XYZ000123', 'UNKNOWN_TYPE'],
  ['U12345UT2020PTC000123', 'SECONDARY_STATE'],
  ['U12345SK2020PTC000123', 'SECONDARY_STATE'],
])('separates code review for %s', (value, code) => {
  const r = validateCIN(value, 2026)
  expect(r.formatValid).toBe(true)
  expect(r.warnings.map((w) => w.code)).toEqual([code])
})
it('exports explicit review status for valid shape with two unknown codes', () => {
  const rows = processBatch('U12345ZZ2020XYZ000123', 2026)
  expect(toCSV(rows)).toContain('"Valid format — Needs review"')
  expect(rows[0]?.warnings).toHaveLength(2)
})
it('keeps error and warning together without confirmed details', () => {
  const r = validateIdentifier('X12A45ZZ2027XYZ0000O1', 2026)
  expect(r.details).toBeNull()
  expect(r.errors.map((e) => e.code)).toEqual([
    'LISTING',
    'INDUSTRY_DIGITS',
    'YEAR_RANGE',
    'REGISTRATION_DIGITS',
  ])
  expect(r.warnings.map((w) => w.code)).toEqual([
    'UNKNOWN_STATE',
    'UNKNOWN_TYPE',
  ])
})
// Boundary acceptance concerns digit shape only. No reserved range assumed.
it.each(['AAA-0000', 'ZZZ-9999', ' abC-0001\t'])(
  'accepts LLPIN shape %s',
  (s) => {
    expect(validateIdentifier(s, 2026)).toMatchObject({
      formatValid: true,
      entity: 'LLP',
      details: null,
      registrationVerified: false,
    })
  },
)
it.each([
  ['AB-1234', 'LLPIN_LENGTH'],
  ['ABCD-1234', 'LLPIN_LENGTH'],
  ['ABC_1234', 'LLPIN_SEPARATOR'],
  ['AB1-2345', 'LLPIN_PREFIX'],
  ['ABC-123O', 'LLPIN_SUFFIX'],
  ['ABC-123', 'LLPIN_LENGTH'],
  ['ABC-12345', 'LLPIN_LENGTH'],
  ['ABC1234', 'LLPIN_SEPARATOR'],
  ['ＡBC-1234', 'NON_ASCII'],
  ['ABC-１234', 'NON_ASCII'],
  ['ABC-1234\u200b', 'NON_ASCII'],
])('diagnoses %s', (s, code) => {
  expect(validateLLPIN(s).errors.map((e) => e.code)).toContain(code)
  expect(validateIdentifier(s, 2026).formatValid).toBe(false)
})
it('repeats mixed CRLF / LF / CR batches without sharing mutable results', () => {
  const input =
    '\t\n abc-0001 \r\n\rU00001MH2026PTC000007\nABC-0001\r\n???\r???'
  const a = processBatch(input, 2026),
    b = processBatch(input, 2026)
  expect(a).toEqual(b)
  expect(a.map((r) => [r.lineNumber, r.duplicateOf])).toEqual([
    [2, null],
    [4, null],
    [5, 2],
    [6, null],
    [7, 6],
  ])
  expect(a[0]).toMatchObject({ original: ' abc-0001 ', normalized: 'ABC-0001' })
  a[3]?.errors.pop()
  expect(processBatch(input, 2026)).toEqual(b)
})
it('switches policy at Indian new year', () => {
  const s = 'U12345TN2027PTC123456'
  expect(
    validateCIN(s, indiaYear(new Date('2026-12-31T18:29:59Z'))).formatValid,
  ).toBe(false)
  expect(
    validateCIN(s, indiaYear(new Date('2026-12-31T18:30:00Z'))).formatValid,
  ).toBe(true)
})
it('rejects an extreme single line and keeps subsequent physical positions', () => {
  const rows = processBatch(
    'U12345MH' + '1'.repeat(100000) + '\n\nZZZ-9999',
    2026,
  )
  expect(rows[0]?.errors[0]?.code).toBe('CIN_LENGTH')
  expect(rows[1]?.lineNumber).toBe(3)
})
it('retains quotes and embedded CRLF in one quoted CSV field', () => {
  expect(csvCell('a,"b"\r\nc')).toBe('"a,""b""\r\nc"')
})

it('identifies the historical cutoff as checker policy in the diagnostic', () => {
  const old = validateCIN('U74140DL1849OPC284935', 2026)
  expect(old.errors[0]?.code).toBe('YEAR_RANGE')
  expect(old.errors[0]?.message).toContain('local policy')
  expect(old.errors[0]?.message).toContain('1850')
  expect(validateCIN('U74140DL1850OPC284935', 2026).formatValid).toBe(true)
})

it.each(['UT', 'SK'])('flags secondary-only %s without rejecting its shape', (code) => {
  const row = validateCIN(`U12345${code}2020PTC000001`, 2026)
  expect(row.formatValid).toBe(true)
  expect(row.details?.stateCode).toBe(code)
  expect(row.warnings.map((w) => w.code)).toEqual(['SECONDARY_STATE'])
  expect(row.registrationVerified).toBe(false)
})
