import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Header, Hero, FormatGuide, Footer } from './components/Page'
import { InputPanel } from './components/InputPanel'
import { Results } from './components/Results'
import { Icon } from './components/Icon'
import type { Row } from './types'
import './style.css'

function App() {
  const [rows, setRows] = useState<Row[]>([])
  return (
    <div id="top">
      <a href="#ids" className="skip">
        Skip to checker
      </a>
      <Header />
      <main>
        <Hero />
        <div className="wrap workspace">
          <InputPanel onResults={setRows} />
          <p className="notice">
            <Icon name="info" size={17} />
            Format validation only. Company registration and current corporate
            status are not independently verified.
          </p>
          {rows.length > 0 && <Results rows={rows} />}
          <FormatGuide />
        </div>
      </main>
      <Footer />
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
