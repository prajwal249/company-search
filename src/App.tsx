import { useMemo, useState } from 'react'
import data from './data/companies.json'
import { MAX_QUERY, hiddenBetter, search } from './search/search'
import { ResultCard } from './components/ResultCard'

const unique = (key: 'state' | 'status') => [...new Set(data.map(company => company[key]))].sort()

const quickSearches = [
  { query: 'Everline Foods', type: 'Former name', detail: 'Find a company by its previous name' },
  { query: 'Arohan Stels', type: 'Similar spelling', detail: 'See a close name match' },
  { query: 'U63241UP2023', type: 'Company number', detail: 'Search with part of a CIN' },
]

function BuildingIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 20V6.8L12 3l7.5 3.8V20M2.5 20h19M8 9h1.5M14.5 9H16M8 12.5h1.5M14.5 12.5H16M10 20v-4h4v4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19 10.1c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m5.5 7.5 4.5 4.5 4.5-4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4.5 10h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function App() {
  const [query, setQuery] = useState('')
  const [state, setState] = useState('')
  const [status, setStatus] = useState('')
  const [limit, setLimit] = useState(20)
  const results = useMemo(() => search(data, query, state, status), [query, state, status])
  const unfiltered = results.length === 0 && (state || status) ? search(data, query).length : 0
  const trimmedQuery = query.trim()
  const shown = trimmedQuery.slice(0, 40) + (trimmedQuery.length > 40 ? '…' : '')
  const hidden = useMemo(() => hiddenBetter(data, query, state, status), [query, state, status])
  const active = Boolean(trimmedQuery || state || status)

  const update = (setter: (value: string) => void) => (event: { target: { value: string } }) => {
    setter(event.target.value)
    setLimit(20)
  }

  const reset = () => {
    setQuery('')
    setState('')
    setStatus('')
    setLimit(20)
  }

  const useQuickSearch = (value: string) => {
    setQuery(value)
    setLimit(20)
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="/" aria-label="Company Search home">
            <span className="brand-mark"><BuildingIcon /></span>
            <span className="brand-name">Company<span>Search</span></span>
          </a>
          <div className="header-note">
            <span className="header-note-dot" />
            <span>India company directory</span>
          </div>
        </div>
      </header>

      <main className="page-content">
        <section className="hero-section" aria-labelledby="page-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-mark" /> COMPANY LOOKUP <span className="eyebrow-divider">/</span> INDIA</p>
            <h1 id="page-title">The right company.<br /><span>Without the guesswork.</span></h1>
            <p className="hero-description">
              Find a company by its current name, a former name, or its company number—all in one clear search.
            </p>
          </div>

          <aside className="directory-overview" aria-label="Directory overview">
            <div className="overview-heading">
              <span className="overview-icon"><BuildingIcon /></span>
              <span>Directory overview</span>
              <span className="overview-live"><span /> Ready</span>
            </div>
            <div className="overview-total">
              <strong>{data.length.toLocaleString('en-IN')}</strong>
              <span>company records</span>
            </div>
            <div className="overview-stats">
              <div><strong>{unique('state').length}</strong><span>States</span></div>
              <div><strong>{unique('status').length}</strong><span>Status types</span></div>
            </div>
            <div className="overview-decoration" aria-hidden="true" />
          </aside>
        </section>

        <section className="search-panel" aria-label="Search company records">
          <div className="search-panel-heading">
            <div>
              <p className="section-kicker">SEARCH THE DIRECTORY</p>
              <h2>Company search</h2>
            </div>
            <span className="records-chip"><span className="records-chip-dot" />{data.length.toLocaleString('en-IN')} records</span>
          </div>

          <div className="search-input-wrap">
            <span className="search-input-icon"><SearchIcon /></span>
            <input
              type="search"
              aria-label="Company name or number"
              aria-controls="company-results"
              placeholder="Try a company name, former name, or CIN"
              value={query}
              onChange={update(setQuery)}
            />
            {query && (
              <button type="button" className="clear-search" onClick={() => { setQuery(''); setLimit(20) }} aria-label="Clear search">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>

          <div className="filters-row">
            <label className="filter-field" htmlFor="state-filter">
              <span className="filter-label"><LocationIcon />State</span>
              <span className="select-wrap">
                <select id="state-filter" aria-label="state" value={state} onChange={update(setState)}>
                  <option value="">All states</option>
                  {unique('state').map(option => <option key={option}>{option}</option>)}
                </select>
                <ChevronIcon />
              </span>
            </label>

            <label className="filter-field" htmlFor="status-filter">
              <span className="filter-label">
                <span className="status-filter-icon" aria-hidden="true"><span /></span>
                Status
              </span>
              <span className="select-wrap">
                <select id="status-filter" aria-label="status" value={status} onChange={update(setStatus)}>
                  <option value="">All statuses</option>
                  {unique('status').map(option => <option key={option}>{option}</option>)}
                </select>
                <ChevronIcon />
              </span>
            </label>

            {(state || status) && (
              <button type="button" className="clear-filters" onClick={() => { setState(''); setStatus(''); setLimit(20) }}>
                Clear filters
              </button>
            )}
          </div>

          <div className="search-panel-footer">
            <span className="search-tip-icon" aria-hidden="true">i</span>
            <span>Searches include former names and partial company numbers.</span>
            {query.length > MAX_QUERY && <span className="query-limit">Only the first {MAX_QUERY} characters are searched.</span>}
          </div>
        </section>

        {!active ? (
          <section className="quick-start" aria-labelledby="quick-start-title">
            <div className="section-heading">
              <div>
                <p className="section-kicker">A FEW IDEAS TO START</p>
                <h2 id="quick-start-title">Try a search</h2>
              </div>
              <span className="section-heading-note">Select an example to explore the directory</span>
            </div>
            <div className="quick-search-grid">
              {quickSearches.map(item => (
                <button
                  type="button"
                  className="quick-search-card"
                  key={item.query}
                  onClick={() => useQuickSearch(item.query)}
                  aria-label={`Search for ${item.query}: ${item.detail}`}
                >
                  <span className="quick-search-type">{item.type}</span>
                  <span className="quick-search-query">{item.query}</span>
                  <span className="quick-search-detail">{item.detail}</span>
                  <span className="quick-search-arrow"><ArrowIcon /></span>
                </button>
              ))}
            </div>
          </section>
        ) : results.length === 0 ? (
          <section className="empty-state" aria-live="polite">
            <span className="empty-state-icon"><SearchIcon /></span>
            <div className="empty-state-copy">
              <p className="section-kicker">NO RESULTS YET</p>
              <h2>No companies match those details</h2>
              <p className="empty-state-message">
                {unfiltered > 0
                  ? `${unfiltered.toLocaleString('en-IN')} ${unfiltered === 1 ? 'company matches' : 'companies match'} before applying your filters.`
                  : shown ? `We couldn't find a close match for “${shown}”.` : 'No company has this state and status combination.'}
              </p>
              <ul className="suggestion-list">
                {(state || status) && <li>Clear a filter to broaden your results.</li>}
                {shown && <li>Try fewer words or check the spelling.</li>}
                <li>For a company number, search the full CIN or at least 6 characters.</li>
              </ul>
              <button type="button" className="text-action" onClick={reset}>Clear search and filters <ArrowIcon /></button>
            </div>
          </section>
        ) : (
          <section id="company-results" className="results-section" aria-live="polite">
            {hidden && (
              <div className="filter-notice">
                <span className="notice-icon" aria-hidden="true">!</span>
                <p>A closer match is hidden by your filters: <strong>{hidden.company.name}</strong> ({hidden.company.state}, {hidden.company.status}).</p>
                <button type="button" onClick={() => { setState(''); setStatus(''); setLimit(20) }}>Clear filters</button>
              </div>
            )}

            <div className="results-heading">
              <div>
                <p className="section-kicker">DIRECTORY RESULTS</p>
                <h2>{results.length.toLocaleString('en-IN')} {results.length === 1 ? 'company' : 'companies'} found</h2>
                <p className="results-context">
                  {trimmedQuery ? <>Showing matches for <strong>“{shown}”</strong></> : 'Matching your selected filters'}
                </p>
              </div>
              <div className="results-meta">
                <span className="results-meta-number">{Math.min(limit, results.length)}</span>
                <span>of {results.length.toLocaleString('en-IN')} shown</span>
              </div>
            </div>

            <ul className="results-grid">
              {results.slice(0, limit).map(result => <ResultCard key={result.company.number} result={result} />)}
            </ul>

            {results.length > limit && (
              <div className="show-more-wrap">
                <button type="button" className="show-more-button" onClick={() => setLimit(limit + 20)}>
                  Show more companies <span>{Math.min(20, results.length - limit)} more</span>
                </button>
              </div>
            )}
          </section>
        )}

        <footer className="site-footer">
          <span className="footer-brand"><span className="footer-mark"><BuildingIcon /></span>Company Search</span>
          <span>Search by name, former name, or company number.</span>
        </footer>
      </main>
    </div>
  )
}
