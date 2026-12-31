import type { Result } from '../types'
const date = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' })
const hit = (on: boolean) => (on ? 'bg-yellow-100' : '')
const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
export function ResultCard({ result: { company: c, reason, field } }: { result: Result }) {
  return (
    <li className="border-b border-slate-200 py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold min-w-0 break-words"><span className={hit(field === 'name')}>{c.name}</span></h2>
        <span className={`rounded px-2 text-sm ${c.status === 'Active' ? 'bg-green-100 text-green-900' : 'bg-amber-100 text-amber-900'}`}>{c.status}</span>
      </div>
      {c.oldName && <p className="text-sm text-slate-600 break-words"><span className={hit(field === 'oldName')}>Formerly: {c.oldName}</span></p>}
      <p className="text-sm tabular-nums break-all"><span className={hit(field === 'number')}>{c.number}</span></p>
      <dl className="mt-2 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
        {[['State', c.state], ['Incorporated', date.format(new Date(c.incorporated))], ['Paid-up capital', rupees.format(c.capital)]].map(([k, v]) => (
          <div key={k}><dt className="text-slate-500">{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      {reason && <p className="mt-2 text-sm text-brand">Matched: {reason}</p>}
    </li>
  )
}
