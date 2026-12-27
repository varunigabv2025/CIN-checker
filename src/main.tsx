import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { processBatch } from './core'
import { indiaYear } from './utils/year'
import type { Row } from './types'
import './style.css'

// Temporary manual test harness. Replace when the visual reference arrives.
function Harness() {
  const [rows, setRows] = useState<Row[] | null>(null)
  return (
    <main className="p-4">
      <p>Format check only. Registration is never verified.</p>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          const text = new FormData(event.currentTarget).get('input')
          setRows(processBatch(String(text ?? ''), indiaYear(new Date())))
        }}
      >
        <label htmlFor="input">One CIN or LLPIN per line</label>
        <textarea
          id="input"
          name="input"
          rows={5}
          spellCheck={false}
          className="block border w-full"
          onChange={() => setRows(null)}
        />
        <button className="border p-1">Run check</button>
      </form>
      {rows && (
        <output>
          {rows.length} entries. Showing up to 100.
          <pre className="whitespace-pre-wrap">
            {JSON.stringify(rows.slice(0, 100), null, 2)}
          </pre>
        </output>
      )}
    </main>
  )
}
createRoot(document.getElementById('root')!).render(<Harness />)
