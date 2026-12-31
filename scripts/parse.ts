import Papa from 'papaparse'
export function parseCompanies(text: string) {
const { data, errors, meta } = Papa.parse<Record<string, string>>(text, { header: true, skipEmptyLines: true })
const cols = ['company_number','name','old_name','state','incorporated','status','paid_up_capital_inr']
const states = ['Uttar Pradesh','Delhi','Gujarat','Rajasthan','Karnataka','Maharashtra','West Bengal','Tamil Nadu','Kerala','Telangana']
const statuses = ['Active','Amalgamated','Strike Off','Under Liquidation']
const fail = (m: string): never => { throw new Error(`companies.csv: ${m}`) }
if (errors.length) fail(errors[0].message)
for (const c of cols) if (!meta.fields?.includes(c)) fail(`missing column ${c}`)
const seen = new Set<string>()
const rows = data.map((r, i) => {
  const at = `row ${i + 2}`
  for (const c of cols) if (c !== 'old_name' && !r[c]?.trim()) fail(`${at}: empty ${c}`)
  if (seen.has(r.company_number)) fail(`${at}: duplicate company number`)
  seen.add(r.company_number)
  const d = new Date(r.incorporated)
  if (isNaN(+d) || d.toISOString().slice(0, 10) !== r.incorporated) fail(`${at}: bad date`)
  if (!states.includes(r.state)) fail(`${at}: unknown state`)
  if (!statuses.includes(r.status)) fail(`${at}: unknown status`)
  if (!/^\d+$/.test(r.paid_up_capital_inr)) fail(`${at}: bad capital`)
  return { number: r.company_number, name: r.name, oldName: /^(nan|null|none|n\/?a|-)?$/i.test((r.old_name ?? '').trim()) ? '' : r.old_name.trim(), state: r.state, incorporated: r.incorporated, status: r.status, capital: Number(r.paid_up_capital_inr) }
})
return rows
}
