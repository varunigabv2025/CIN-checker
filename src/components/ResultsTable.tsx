import { Fragment, useState } from 'react'
import type { Row } from '../types'
import { entityLabel, fields, formatLabel } from '../utils/results'
import { Icon } from './Icon'
import { ResultDetails } from './ResultDetails'
const columns = [
  'Line',
  'Identifier',
  'Format',
  'Entity type',
  'Listing',
  'State',
  'Incorporation year',
  'Company type',
  'Details',
]
export function ResultsTable({ rows }: { rows: Row[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <table aria-label="Identifier validation results">
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const n = row.lineNumber
          const expanded = open === n
          const review = row.formatValid && row.warnings.length > 0
          return (
            <Fragment key={n}>
              <tr className="entry">
                <td data-label="Line">{n}</td>
                <td data-label="Identifier">
                  <code dir="ltr">{row.normalized}</code>
                  {row.duplicateOf !== null && (
                    <small>Duplicate of line {row.duplicateOf}</small>
                  )}
                </td>
                <td data-label="Format">
                  <span
                    className={
                      review ? 'warn review' : row.formatValid ? 'good' : 'bad'
                    }
                  >
                    <Icon
                      name={
                        review ? 'warn' : row.formatValid ? 'check' : 'error'
                      }
                      size={15}
                    />
                    {formatLabel(row)}
                  </span>
                  {row.warnings.length > 0 && (
                    <small className="warn">
                      {row.warnings.length} warning
                      {row.warnings.length > 1 ? 's' : ''}
                    </small>
                  )}
                </td>
                <td data-label="Entity type">{entityLabel(row)}</td>
                {fields(row).map((v, i) => (
                  <td data-label={columns[4 + i]} key={i}>
                    {v}
                  </td>
                ))}
                <td>
                  <button
                    className="toggle"
                    aria-label={'Details for line ' + n}
                    aria-expanded={expanded}
                    aria-controls={expanded ? 'details-' + n : undefined}
                    onClick={() => setOpen(expanded ? null : n)}
                  >
                    <span>Details</span>
                    <Icon name="down" />
                  </button>
                </td>
              </tr>
              {expanded && (
                <tr id={'details-' + n} className="expanded">
                  <td colSpan={9}>
                    <ResultDetails row={row} />
                  </td>
                </tr>
              )}
            </Fragment>
          )
        })}
      </tbody>
    </table>
  )
}
