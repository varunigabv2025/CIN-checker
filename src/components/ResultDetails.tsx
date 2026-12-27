import type { Row } from '../types'
import { Icon } from './Icon'

export function IdentifierBreakdown({ row }: { row: Row }) {
  if (!row.formatValid) return null
  const d = row.details
  if (!d)
    return (
      <p>
        <b>LLPIN structure</b> · Three letters, one hyphen and four digits.
        State and incorporation year are not encoded in LLPIN. Company
        classification and stock listing do not apply.
      </p>
    )
  const parts = [
    ['Listing indicator', row.normalized[0], d.listing],
    ['Industry code', d.industryCode, ''],
    ['State code', d.stateCode, d.state ?? 'Review code'],
    ['Incorporation year', d.year, ''],
    [
      'Company classification',
      d.companyTypeCode,
      d.companyType ?? 'Review code',
    ],
    ['Registration number', d.registrationNumber, ''],
  ]
  return (
    <section>
      <h4>CIN breakdown</h4>
      <dl className="parts">
        {parts.map(([name, code, label]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>
              <code>{code}</code>
              {label}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
export function ResultDetails({ row }: { row: Row }) {
  return (
    <div className="detail">
      <dl className="pair">
        <div>
          <dt>Original identifier</dt>
          <dd>
            <code dir="ltr">{row.original}</code>
          </dd>
        </div>
        <div>
          <dt>Normalized identifier</dt>
          <dd>
            <code dir="ltr">{row.normalized}</code>
          </dd>
        </div>
      </dl>
      {row.duplicateOf !== null && (
        <p>
          <Icon name="copy" />
          Duplicate of line {row.duplicateOf} after normalization.
        </p>
      )}
      {row.errors.map((e) => (
        <p className="bad" key={e.code}>
          <Icon name="error" />
          Error — {e.message}
        </p>
      ))}
      {row.warnings.map((w) => (
        <p className="warn" key={w.code}>
          <Icon name="warn" />
          Warning — {w.message}
        </p>
      ))}
      <IdentifierBreakdown row={row} />
    </div>
  )
}
