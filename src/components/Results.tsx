import { useEffect, useMemo, useRef, useState } from 'react'
import type { Row } from '../types'
import {
  initialFilters,
  filterRows,
  summarize,
  type Filters,
} from '../utils/results'
import { toCSV, download } from '../utils/export'
import { ResultsTable } from './ResultsTable'
import { Icon } from './Icon'

const labels = [
  'Total identifiers',
  'Valid formats',
  'Invalid formats',
  'With warnings',
  'Duplicates',
]
const icons = ['scan', 'check', 'error', 'warn', 'copy'] as const
const pageSize = 20
function SummaryCards({ counts }: { counts: number[] }) {
  return (
    <dl className="stats">
      {labels.map((label, i) => (
        <div key={label}>
          <dt>
            <Icon name={icons[i]!} />
            {label}
          </dt>
          <dd>{counts[i]}</dd>
        </div>
      ))}
    </dl>
  )
}
function ResultsFilters({
  value,
  change,
}: {
  value: Filters
  change: (f: Filters) => void
}) {
  return (
    <div className="filters">
      <label className="search">
        <Icon name="search" />
        <input
          type="search"
          aria-label="Search by identifier"
          placeholder="Search by identifier"
          value={value.search}
          onChange={(e) => change({ ...value, search: e.target.value })}
        />
      </label>
      <select
        aria-label="Format"
        value={value.format}
        onChange={(e) => change({ ...value, format: e.target.value })}
      >
        <option value="">All formats</option>
        <option>Valid</option>
        <option>Invalid</option>
      </select>
      <select
        aria-label="Entity type"
        value={value.entity}
        onChange={(e) => change({ ...value, entity: e.target.value })}
      >
        <option value="">All entities</option>
        <option>Company</option>
        <option>LLP</option>
        <option>Unconfirmed</option>
      </select>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={value.warnings}
          onChange={(e) => change({ ...value, warnings: e.target.checked })}
        />
        Warnings only
      </label>
      <button className="link" onClick={() => change(initialFilters)}>
        Reset filters
      </button>
    </div>
  )
}
function ExportActions({ rows }: { rows: Row[] }) {
  const [message, setMessage] = useState('')
  const request = useRef(0)
  useEffect(() => {
    setMessage('')
    return () => {
      request.current++
    }
  }, [rows])
  async function copy() {
    const current = ++request.current
    setMessage('')
    const text = toCSV(rows)
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      if (current !== request.current) return
      const focus = document.activeElement
      const box = document.createElement('textarea')
      box.value = text
      box.style.cssText = 'position:fixed;left:-9999px;top:0'
      document.body.append(box)
      box.select()
      let copied = false
      try {
        copied = document.execCommand('copy')
      } catch {
        /* clipboard unavailable */
      }
      box.remove()
      if (focus instanceof HTMLElement) focus.focus()
      if (!copied) {
        setMessage('Clipboard unavailable. Download the CSV instead.')
        return
      }
    }
    if (current !== request.current) return
    setMessage('Copied ' + rows.length + ' matching entries as CSV.')
  }
  return (
    <div>
      <div className="actions">
        <button disabled={!rows.length} onClick={copy}>
          <Icon name="copy" />
          Copy results
        </button>
        <button disabled={!rows.length} onClick={() => download(rows)}>
          <Icon name="download" />
          Download CSV
        </button>
      </div>
      <p role="status">{message}</p>
    </div>
  )
}
export function Results({ rows }: { rows: Row[] }) {
  const [filters, setFilters] = useState(initialFilters)
  const [page, setPage] = useState(0)
  const title = useRef<HTMLHeadingElement>(null)
  const tableStart = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    setFilters(initialFilters)
    setPage(0)
    title.current?.focus({ preventScroll: true })
    title.current?.scrollIntoView({ block: 'start' })
  }, [rows])
  const counts = useMemo(() => summarize(rows), [rows])
  const matches = useMemo(() => filterRows(rows, filters), [rows, filters])
  const start = page * pageSize
  const end = Math.min(start + pageSize, matches.length)
  const pages = Math.ceil(matches.length / pageSize)
  function go(n: number) {
    setPage(n)
    tableStart.current?.focus({ preventScroll: true })
    tableStart.current?.scrollIntoView({ block: 'start' })
  }
  return (
    <section id="results" aria-labelledby="results-heading">
      <div className="tools">
        <h2 id="results-heading" tabIndex={-1} ref={title}>
          Validation results
          <span className="sr-only">
            . {counts[0]} entries, {counts[1]} valid formats, {counts[2]}{' '}
            invalid, {counts[3]} with warnings, {counts[4]} duplicates.
          </span>
        </h2>
        <ExportActions rows={matches} />
      </div>
      <SummaryCards counts={counts} />
      {rows.some((r) => r.formatValid && r.warnings.length > 0) && (
        <p className="review-note">
          Valid formats include entries marked “Needs review”. Check their codes
          in Details before relying on them.
        </p>
      )}
      <ResultsFilters
        value={filters}
        change={(f) => {
          setFilters(f)
          setPage(0)
        }}
      />
      <p role="status" tabIndex={-1} ref={tableStart}>
        {matches.length
          ? 'Showing ' +
            (start + 1) +
            '–' +
            end +
            ' of ' +
            matches.length +
            '. Copy and CSV include all matching rows.'
          : 'No matching identifiers. Try clearing your filters.'}
      </p>
      {matches.length > 0 && (
        <ResultsTable key={page} rows={matches.slice(start, end)} />
      )}
      {pages > 1 && (
        <div className="pagination">
          <button disabled={!page} onClick={() => go(0)}>
            First
          </button>
          <button disabled={!page} onClick={() => go(page - 1)}>
            Previous
          </button>
          <span>
            Page {page + 1} of {pages}
          </span>
          <button disabled={page + 1 >= pages} onClick={() => go(page + 1)}>
            Next
          </button>
          <button disabled={page + 1 >= pages} onClick={() => go(pages - 1)}>
            Last
          </button>
        </div>
      )}
    </section>
  )
}
