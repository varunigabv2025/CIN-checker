import { it, expect } from 'vitest'
import { processBatch } from '../src/core'
import { csvCell, toCSV } from '../src/utils/export'
import {
  fields,
  initialFilters,
  filterRows,
  summarize,
} from '../src/utils/results'
const rows = processBatch(
  'AAA-0001\n aaa-0001 \nAAA–0001\nL00001MH1991PLC000003\nU12345ZZ2020XYZ000123\nX12345ZZ2020PTC000123',
  2026,
)
it('counts rows, not individual warnings, even for an invalid row', () => {
  expect(summarize(rows)).toEqual([6, 4, 2, 2, 1])
})
it('intersects filters without treating inferred types as confirmed', () => {
  expect(
    filterRows(rows, { ...initialFilters, entity: 'LLP' }).map(
      (r) => r.lineNumber,
    ),
  ).toEqual([1, 2])
  expect(
    filterRows(rows, {
      ...initialFilters,
      search: ' zz ',
      format: 'Invalid',
      warnings: true,
      entity: 'Unconfirmed',
    }).map((r) => r.lineNumber),
  ).toEqual([6])
})
it('keeps absent fields distinct from undecoded codes', () => {
  expect(fields(rows[0]!)).toEqual([
    'Not applicable',
    'Not encoded in LLPIN',
    'Not encoded in LLPIN',
    'Not applicable',
  ])
  expect(fields(rows[4]!)).toEqual([
    'Unlisted',
    'ZZ (review)',
    '2020',
    'XYZ (review)',
  ])
})
it.each([
  '=1+1',
  '+42',
  '-2',
  '@SUM(A1)',
  ' \t=42',
  '\u200b@A2',
  '＝12',
  '000123',
])('protects %s in CSV', (input) => {
  expect(csvCell(input)).toBe('"\'' + input + '"')
})
it('quotes separators, embeds quotes and retains original data and leading zeros', () => {
  expect(csvCell('x,"z"')).toBe('"x,""z"""')
  const csv = toCSV(rows)
  expect(csv).toContain('" aaa-0001 ","AAA-0001"')
  expect(csv).toContain('"\'00001","MH","PLC","\'000003"')
  expect(csv).toContain('UNKNOWN_TYPE')
  expect(csv).toContain('NON_ASCII')
  expect(csv.split('\r\n')).toHaveLength(7)
})
