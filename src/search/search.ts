import type { Company, Result } from '../types'
import { core, normalize } from './normalize'
import { distance } from './distance'
export const MAX_QUERY = 100

/** Lower is better; null means no match */
function nameScore(query: string, name: string): number | null {
  const q = core(query), n = core(name)
  if (!q) return null
  if (q === n) return normalize(query) === normalize(name) ? 1 : 1.5
  if (n.startsWith(q) || n.replace(/ /g, '').startsWith(q.replace(/ /g, ''))) return 2
  const words = n.split(' ')
  let edits = 0
  for (const t of q.split(' ')) {
    if (words.some(w => w.startsWith(t))) continue
    const allowed = t.length < 4 ? 0 : t.length < 8 ? 1 : 2
    const best = Math.min(...words.map(w => distance(t, w)))
    if (best > allowed) return null
    edits += best
  }
  return 3 + edits
}

function match(query: string, c: Company): Result | null {
  const num = query.replace(/[^a-z0-9]/gi, '').toUpperCase()
  if (num.length >= 6 && /\d/.test(num)) {
    if (c.number === num) return { company: c, reason: 'Exact company number', field: 'number', score: 0 }
    if (c.number.includes(num)) return { company: c, reason: 'Part of company number', field: 'number', score: 2 }
    if (num.length === c.number.length && distance(num, c.number) === 1)
      return { company: c, reason: 'Close number, please check it', field: 'number', score: 5 }
  }
  const now = nameScore(query, c.name)
  const old = c.oldName ? nameScore(query, c.oldName) : null
  if (now !== null && (old === null || now <= old + 0.5))
    return { company: c, reason: now >= 4 ? 'Similar spelling of name' : 'Name', field: 'name', score: now }
  if (old !== null) return { company: c, reason: (old >= 4 ? 'Similar spelling of old name' : 'Old name'), field: 'oldName', score: old + 0.5 }
  return null
}

export function search(all: Company[], query: string, state = '', status = ''): Result[] {
  const q = query.slice(0, MAX_QUERY).trim()
  const pool = all.filter(c => (!state || c.state === state) && (!status || c.status === status))
  const found = q ? pool.flatMap(c => match(q, c) ?? []) : pool.map(company => ({ company, reason: '', score: 0 }))
  return found.sort((a, b) =>
    a.score - b.score ||
    Number(b.company.status === 'Active') - Number(a.company.status === 'Active') ||
    b.company.incorporated.localeCompare(a.company.incorporated))
}

/** A better match that the state or status filter is hiding, while weaker ones still show */
export function hiddenBetter(all: Company[], query: string, state = '', status = ''): Result | null {
  if (!query.trim() || (!state && !status)) return null
  const best = search(all, query)[0]
  const shown = search(all, query, state, status)[0]
  return best && shown && best.score < shown.score ? best : null
}
