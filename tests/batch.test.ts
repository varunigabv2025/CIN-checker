import { it, expect } from 'vitest'
import { detectDuplicate, processBatch } from '../src/core'

it('returns no phantom entries', () => {
  expect(processBatch('', 2026)).toEqual([])
  expect(processBatch(' \n\t\r\n', 2026)).toEqual([])
})
it('retains first occurrence across repeats', () => {
  const seen = new Map<string, number>()
  expect(detectDuplicate(seen, 'ABC-1234', 3)).toBeNull()
  expect(detectDuplicate(seen, 'ABC-1234', 4)).toBe(3)
  expect(detectDuplicate(seen, 'ABC-1234', 5)).toBe(3)
})
it('preserves original text and physical lines in mixed batches', () => {
  const rows = processBatch(
    '\r\n aaa-0001 \r\n??\rU74140DL2015OPC284935\n\nAAA-0001\n??\nAAA0001\n',
    2026,
  )
  expect(rows.map((r) => [r.lineNumber, r.formatValid, r.duplicateOf])).toEqual(
    [
      [2, true, null],
      [3, false, null],
      [4, true, null],
      [6, true, 2],
      [7, false, 3],
      [8, false, null],
    ],
  )
  expect(rows[0]).toMatchObject({
    original: ' aaa-0001 ',
    normalized: 'AAA-0001',
  })
  expect(rows[1]?.errors[0]?.code).toBe('UNKNOWN_IDENTIFIER')
  expect(rows[5]?.errors[0]?.code).toBe('LLPIN_SEPARATOR')
  expect(processBatch('AAA-0001', 2026)[0]?.duplicateOf).toBeNull()
})
it('keeps all rows across 20,000 entries', () => {
  const lines = Array.from(
    { length: 10000 },
    (_, i) => 'ABC-' + String(i).padStart(4, '0'),
  )
  const rows = processBatch([...lines, ...lines].join('\n'), 2026)
  expect(rows).toHaveLength(20000)
  expect(rows.filter((r) => r.duplicateOf === null)).toHaveLength(10000)
  expect(rows.at(-1)).toMatchObject({
    lineNumber: 20000,
    duplicateOf: 10000,
    normalized: 'ABC-9999',
  })
})
