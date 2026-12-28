import type { Row } from '../types'
import { normalizeInput } from '../core'

export const initialFilters = {
  search: '',
  format: '',
  entity: '',
  warnings: false,
}
export type Filters = typeof initialFilters
export function filterRows(rows: Row[], f: Filters) {
  const term = normalizeInput(f.search)
  return rows.filter(
    (r) =>
      (!term || r.normalized.includes(term)) &&
      (!f.format || r.formatValid === (f.format === 'Valid')) &&
      (!f.entity || entityLabel(r) === f.entity) &&
      (!f.warnings || r.warnings.length > 0),
  )
}
export function summarize(rows: Row[]) {
  const valid = rows.filter((r) => r.formatValid).length
  return [
    rows.length,
    valid,
    rows.length - valid,
    rows.filter((r) => r.warnings.length > 0).length,
    rows.filter((r) => r.duplicateOf !== null).length,
  ]
}
export function formatLabel(row: Row) {
  if (!row.formatValid) return 'Invalid'
  return row.warnings.length ? 'Valid format — Needs review' : 'Valid'
}
export function entityLabel(row: Row) {
  return row.formatValid ? row.entity : 'Unconfirmed'
}
export function fields(row: Row) {
  const d = row.details
  if (d)
    return [
      d.listing,
      d.state ?? d.stateCode + ' (review)',
      String(d.year),
      d.companyType ?? d.companyTypeCode + ' (review)',
    ]
  return row.formatValid
    ? [
        'Not applicable',
        'Not encoded in LLPIN',
        'Not encoded in LLPIN',
        'Not applicable',
      ]
    : ['—', '—', '—', '—']
}
