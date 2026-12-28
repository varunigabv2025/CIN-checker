import { useRef, useState, useMemo } from 'react'
import { Icon } from './Icon'
import { isNonblank, splitLines } from '../core/batch'
import { processBatch } from '../core'
import { indiaYear } from '../utils/year'
import type { Row } from '../types'

const sample = [
  'U74140DL2015OPC284935',
  'AAA-0001',
  'L00001MH1991PLC000003',
  'U12345ZZ2020XYZ000123',
  'AB1-12O4',
  ' aaa-0001 ',
  'X74I40D12015OPC28493S',
  'ABC-0427',
].join('\n')
export function InputPanel({
  onResults,
}: {
  onResults: (rows: Row[] | null) => void
}) {
  const [value, setValue] = useState('')
  const [empty, setEmpty] = useState(false)
  const input = useRef<HTMLTextAreaElement>(null)
  const lines = useMemo(() => splitLines(value), [value])
  const count = useMemo(
    () => lines.filter(isNonblank).length,
    [lines],
  )
  const [first, setFirst] = useState(0)
  function edit(text: string) {
    setEmpty(false)
    setValue(text)
    onResults(null)
  }
  function replace(text: string) {
    edit(text)
    input.current?.focus()
    if (input.current) input.current.scrollTop = 0
    setFirst(0)
  }
  function validate() {
    const rows = processBatch(value, indiaYear(new Date()))
    setEmpty(!rows.length)
    onResults(rows.length ? rows : null)
    if (!rows.length) input.current?.focus()
  }
  return (
    <form
      id="checker"
      className="panel"
      onSubmit={(e) => {
        e.preventDefault()
        validate()
      }}
    >
      <div className="tools">
        <h2>
          <Icon name="scan" size={25} />
          <label htmlFor="ids">Enter identifiers</label>
        </h2>
        <div className="actions">
          <button
            type="button"
            className="link"
            onClick={() => replace(sample)}
          >
            <Icon name="sample" />
            Load Sample
          </button>
          <button
            className="link clear"
            type="button"
            onClick={() => replace('')}
            disabled={!value}
          >
            <Icon name="trash" size={17} />
            Clear
          </button>
        </div>
      </div>
      <p id="hint">Paste CINs and LLPINs, one per line.</p>
      <div className="editor">
        <div aria-hidden="true" className="gutter">
          <div style={{ transform: 'translateY(-' + (first % 26) + 'px)' }}>
            {Array.from({ length: 9 }, (_, i) => Math.floor(first / 26) + 1 + i)
              .filter((n) => n <= (value ? lines.length : 3))
              .join('\n')}
          </div>
        </div>
        <textarea
          ref={input}
          id="ids"
          wrap="off"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          aria-describedby="hint empty"
          aria-invalid={empty}
          value={value}
          placeholder={'U74140DL2015OPC284935\nAAA-0001\nL00001MH1991PLC000003'}
          onChange={(e) => edit(e.target.value)}
          onPaste={(event) => {
            // Apply large pastes in one controlled update instead of asking
            // the native editor to insert thousands of line breaks.
            const pasted = event.clipboardData.getData('text/plain')
            if (pasted.length < 50000) return
            event.preventDefault()
            const field = event.currentTarget
            const text = pasted.replace(/\r\n?/g, '\n')
            const { selectionStart: start, selectionEnd: end } = field
            edit(value.slice(0, start) + text + value.slice(end))
            requestAnimationFrame(() => {
              field.setSelectionRange(start + text.length, start + text.length)
              field.scrollTop = field.scrollHeight
            })
          }}
          onScroll={(e) => setFirst(e.currentTarget.scrollTop)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault()
              validate()
            }
          }}
        />
        <span className="count" aria-live="polite">
          {count.toLocaleString('en-IN')} identifier{count === 1 ? '' : 's'}
        </span>
      </div>
      <div id="empty" role="alert">
        {empty && 'Enter at least one CIN or LLPIN to continue.'}
      </div>
      <div className="submit">
        <button className="primary">
          Validate Identifiers <Icon name="arrow" size={20} />
        </button>
        <span>
          <Icon name="lock" size={16} />
          Processed locally in your browser
        </span>
      </div>
    </form>
  )
}
