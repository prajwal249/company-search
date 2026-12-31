import { useMemo, useState } from 'react'
import data from './data/companies.json'
import { MAX_QUERY, hiddenBetter, search } from './search/search'
import { ResultCard } from './components/ResultCard'
const unique = (k: 'state' | 'status') => [...new Set(data.map(c => c[k]))].sort()
const field = 'rounded-md border border-slate-300 bg-white p-3'
export default function App() {
  const [query, setQuery] = useState('')
  const [state, setState] = useState('')
  const [status, setStatus] = useState('')
  const [limit, setLimit] = useState(20)
  const results = useMemo(() => search(data, query, state, status), [query, state, status])
  const unfiltered = results.length === 0 && (state || status) ? search(data, query).length : 0
  const shown = query.trim().slice(0, 40) + (query.trim().length > 40 ? '…' : '')
  const hidden = useMemo(() => hiddenBetter(data, query, state, status), [query, state, status])
  const active = query.trim() || state || status
  const set = (fn: (v: string) => void) => (e: { target: { value: string } }) => { fn(e.target.value); setLimit(20) }
  return (
    <main className="mx-auto max-w-3xl p-4 sm:p-8">
      <h1 className="text-3xl font-bold text-brand">Find a company</h1>
      <p className="mb-4 text-slate-600">Search by current name, old name or company number.</p>
      <div className="flex gap-2">
      <input className={`${field} min-w-0 flex-1 text-lg`} type="search" aria-label="Company name or number" placeholder="e.g. Aarohan Steels" value={query} onChange={set(setQuery)} />
      {query && <button type="button" className={field} onClick={() => { setQuery(''); setLimit(20) }}>Clear</button>}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {([['All states', state, setState, 'state'], ['All statuses', status, setStatus, 'status']] as const).map(([label, value, update, key]) => (
          <select key={key} aria-label={key} className={`${field} min-w-0`} value={value} onChange={set(update)}>
            <option value="">{label}</option>
            {unique(key).map(o => <option key={o}>{o}</option>)}
          </select>
        ))}
      </div>
      {query.length > MAX_QUERY && <p className="mt-2 text-sm">Only the first {MAX_QUERY} characters are searched.</p>}
      {!active ? <p className="mt-6">Start typing, or choose a state or status.</p> : results.length === 0 ? (
        <div className="mt-6">
          <h2 className="font-semibold">No companies match</h2>
          <p className="break-words">{unfiltered > 0
            ? `${unfiltered} ${unfiltered === 1 ? 'company matches' : 'companies match'} without your filters.`
            : shown ? `No current name, old name or company number is close to “${shown}”.` : 'No company has this state and status together.'}</p>
          <ul className="list-disc pl-5">
            {(state || status) && <li>Clear the state and status filters.</li>}
            {shown && <li>Try one or two words from the start of the name, such as the brand.</li>}
            <li>Search by company number, in full or at least 6 characters.</li>
          </ul>
          {(state || status) && <button className="mt-2 text-brand underline" onClick={() => { setState(''); setStatus('') }}>Clear filters</button>}
        </div>
      ) : (
        <>
          <p className="mt-6" role="status">{results.length} {results.length === 1 ? 'company' : 'companies'}</p>
          {hidden && (
            <p className="mt-2 rounded-md bg-yellow-100 p-3 break-words">
              A closer match is hidden by your filters: {hidden.company.name} ({hidden.company.state}, {hidden.company.status}).{' '}
              <button className="underline" onClick={() => { setState(''); setStatus('') }}>Clear filters</button>
            </p>
          )}
          <ul>{results.slice(0, limit).map(r => <ResultCard key={r.company.number} result={r} />)}</ul>
          {results.length > limit && <button className={`${field} mt-4`} onClick={() => setLimit(limit + 20)}>Show more</button>}
        </>
      )}
    </main>
  )
}
