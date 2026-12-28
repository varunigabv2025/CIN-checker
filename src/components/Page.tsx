import { useEffect, useState } from 'react'
import { Icon } from './Icon'

export function Header() {
  const [active, setActive] = useState('checker')
  useEffect(() => {
    function update() {
      const current = ['about', 'guide'].find(
        (id) =>
          document.getElementById(id)!.getBoundingClientRect().top <=
          window.innerHeight * 0.55,
      )
      setActive(
        location.hash === '#about' &&
          document.getElementById('about')!.getBoundingClientRect().top <
            innerHeight
          ? 'about'
          : (current ?? 'checker'),
      )
    }
    update()
    window.addEventListener('scroll', update)
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('hashchange', update)
    }
  }, [])
  return (
    <header>
      <div className="wrap flex items-center justify-between">
        <a className="brand" href="#top" aria-label="CIN Checker home">
          <svg
            width="36"
            height="40"
            viewBox="0 0 36 40"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M18 1 34 7v10c0 10-7 17-16 22C9 34 2 27 2 17V7L18 1Z"
              fill="currentColor"
            />
            <path
              d="M18 5 30 9.5v7.6C30 25 24 31 18 34.7 12 31 6 25 6 17.1V9.5Z"
              fill="#071927"
            />
            <path
              d="M10 18v-5l4-1.5V21zm6 4V11l4-1.5V18z"
              fill="currentColor"
            />
            <path
              d="m10 21 6 5 11-13"
              stroke="white"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
          <span>
            <strong>CIN</strong> Checker
          </span>
        </a>
        <nav aria-label="Main">
          {Object.entries({
            checker: 'Checker',
            guide: 'Format Guide',
            about: 'About',
          }).map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <span className="privacy">
          <Icon name="lock" size={16} />
          Browser only
        </span>
      </div>
    </header>
  )
}
export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="kicker">Indian corporate identifiers</div>
        <h1>
          Decode corporate
          <br />
          identities with <span>confidence.</span>
        </h1>
        <p>Validate and understand Indian CINs and LLPINs instantly.</p>
      </div>
    </section>
  )
}
const sources = [
  [
    'ASI instructions · §3.3.3',
    'https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24',
  ],
  [
    'NSWS · LLPIN example',
    'https://www.nsws.gov.in/s3fs/2022-05/Fill%20Common%20Registration%20Form.pdf#page=8',
  ],
  [
    'CAG · Annexure XXII',
    'https://www.cag.gov.in/uploads/download_audit_report/2021/13_Annexures-061c1b9cd751e70.53281461.pdf#page=50',
  ],
]
export function FormatGuide() {
  return (
    <section id="guide" aria-labelledby="guide-title">
      <h2 id="guide-title">
        <Icon name="book" size={24} />
        Format Guide
      </h2>
      <div className="guide-grid">
        <article>
          <h3>
            CIN <small>21 characters</small>
          </h3>
          <p>A Corporate Identity Number identifies an Indian company.</p>
          <code>U · 74140 · DL · 2015 · OPC · 284935</code>
          <p>
            Read left to right for listing (L listed, U unlisted), industry,
            state, incorporation year, company type and registration number.
          </p>
        </article>
        <article>
          <h3>
            LLPIN <small>8 characters</small>
          </h3>
          <p>
            A Limited Liability Partnership Identification Number identifies an
            Indian LLP.
          </p>
          <code>AAA-0001</code>
          <p>
            Enter three letters, a standard hyphen and four digits. State and
            incorporation year cannot be decoded from an LLPIN.
          </p>
        </article>
      </div>
      <details>
        <summary>
          Common input mistakes <Icon name="down" />
        </summary>
        <p>
          Use one identifier per line. Keep leading zeros. Check O against 0, I
          against 1 and hyphens against longer dashes. Spaces inside a code and
          non-ASCII characters are rejected.
        </p>
      </details>
      <details>
        <summary>
          Validation limits and sources <Icon name="down" />
        </summary>
        <p>
          This checker accepts years from 1850 through the current Indian
          calendar year. The 1850 cutoff is a local plausibility check. No
          official MCA minimum was established. Unknown or
          disputed reference codes can pass format checks with warnings. “Needs
          review” means a code is missing, uncertain or disputed in the local
          references. The sample includes synthetic examples. Some MCA documents
          may restrict access outside their portal. The industry and
          registration digits are checked for shape only. For current records,
          use the{' '}
          <a
            href="https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/company-llp-name-search.html"
            target="_blank"
            rel="noreferrer"
          >
            MCA search
          </a>
          .
        </p>
        <div className="flex flex-wrap gap-4 mt-3">
          {sources.map(([title, url]) => (
            <a key={title} href={url} target="_blank" rel="noreferrer">
              {title} ↗
            </a>
          ))}
        </div>
      </details>
    </section>
  )
}
export function Footer() {
  return (
    <footer id="about">
      <div className="wrap">
        <h2>About CIN Checker</h2>
        <p>
          This independent tool checks Indian corporate identifier formats
          locally in your browser. It sends no identifiers to a server and has
          no affiliation with FileSure or any government agency.
        </p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
