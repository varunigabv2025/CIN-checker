import type { Row } from '../types'
import { fields, entityLabel } from './results'

// CSV has no text type. Protect formula prefixes, including after invisible
// characters, and mark numeric codes explicitly as spreadsheet text.
export function csvCell(value: string) {
  const protectedText =
    /^[\p{C}\s]*[=+@\-＝＋＠－]/u.test(value) ||
    /^[\s\p{C}]*\d/u.test(value) ||
    /^[\t\r\n]/.test(value)
  return '"' + (protectedText ? "'" : '') + value.replaceAll('"', '""') + '"'
}
export function toCSV(rows: Row[]) {
  const header = [
    'Line',
    'Original',
    'Normalized',
    'Format',
    'Entity',
    'Listing',
    'State',
    'Incorporation year',
    'Company type',
    'Industry code',
    'State code',
    'Classification',
    'Registration number',
    'Errors',
    'Warnings',
    'Duplicate of line',
  ]
  return [
    header.join(','),
    ...rows.map((r) => {
      const d = r.details
      const issues = (list: Row['errors'] | Row['warnings']) =>
        list.map((i) => i.code + ' — ' + i.message).join(' | ')
      return [
        r.lineNumber,
        r.original,
        r.normalized,
        r.formatValid ? 'Valid' : 'Invalid',
        entityLabel(r),
        ...fields(r),
        d?.industryCode ?? '',
        d?.stateCode ?? '',
        d?.companyTypeCode ?? '',
        d?.registrationNumber ?? '',
        issues(r.errors),
        issues(r.warnings),
        r.duplicateOf ?? '',
      ]
        .map((v, i) =>
          typeof v === 'number' || (i === 7 && d)
            ? String(v)
            : csvCell(String(v)),
        )
        .join(',')
    }),
  ].join('\r\n')
}
export function download(rows: Row[]) {
  const url = URL.createObjectURL(
    new Blob(['\ufeff', toCSV(rows)], { type: 'text/csv;charset=utf-8' }),
  )
  const a = document.createElement('a')
  a.href = url
  a.download = 'identifier-formats.csv'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}
