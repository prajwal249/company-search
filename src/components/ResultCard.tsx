import type { Result } from '../types'

const date = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' })
const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

const statusClass = (status: string) => {
  if (status === 'Active') return 'status-active'
  if (status === 'Strike Off') return 'status-struck'
  if (status === 'Under Liquidation') return 'status-liquidation'
  return 'status-amalgamated'
}

export function ResultCard({ result: { company: c, reason, field } }: { result: Result }) {
  return (
    <li className="result-card">
      <div className="result-card-top">
        <span className={`company-avatar ${statusClass(c.status)}`} aria-hidden="true">{c.name.charAt(0).toUpperCase()}</span>
        <div className="company-title-wrap">
          <span className="company-label">REGISTERED COMPANY</span>
          <h3 className="company-name">
            {field === 'name' ? <mark className="match-highlight">{c.name}</mark> : c.name}
          </h3>
        </div>
        <span className={`status-badge ${statusClass(c.status)}`}>{c.status}</span>
      </div>

      <div className="company-number-row">
        <span className="metadata-label">CIN</span>
        <span className="company-number">
          {field === 'number' ? <mark className="match-highlight">{c.number}</mark> : c.number}
        </span>
      </div>

      {c.oldName && (
        <p className="former-name">
          <span>Former name</span>
          {field === 'oldName' ? <mark className="match-highlight">{c.oldName}</mark> : c.oldName}
        </p>
      )}

      <dl className="company-details">
        <div>
          <dt>State</dt>
          <dd>{c.state}</dd>
        </div>
        <div>
          <dt>Incorporated</dt>
          <dd>{date.format(new Date(c.incorporated))}</dd>
        </div>
        <div>
          <dt>Paid-up capital</dt>
          <dd>{rupees.format(c.capital)}</dd>
        </div>
      </dl>

      {reason && (
        <div className="match-note">
          <span className="match-note-icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none">
              <path d="m3.3 8.2 3 3 6.4-6.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          Matched: {reason}
        </div>
      )}
    </li>
  )
}
