import { describe, expect, it } from 'vitest'
import data from '../data/companies.json'
import { parseCompanies } from '../../scripts/parse'
import { hiddenBetter, search } from './search'
const head = 'company_number,name,old_name,state,incorporated,status,paid_up_capital_inr\n'
const row = (old: string, cap: string) => `${head}X1,A Limited,${old},Delhi,2000-01-01,Active,${cap}\n`
describe('audit', () => {
  it('a mistyped number never matches by name', () => {
    const q = 'U63241UP2023PTC100009'
    expect(search(data, q).every(r => r.field === 'number')).toBe(true)
  })
  it('reports a closer match hidden by a filter', () => {
    expect(hiddenBetter(data, 'Chandika Textiles Private Limited', 'Maharashtra')?.company.state).toBe('Karnataka')
  })
  it('treats placeholder old names as empty', () => {
    for (const v of ['', 'NaN', 'null', 'N/A', '  ']) expect(parseCompanies(row(v, '5'))[0].oldName).toBe('')
  })
  it('rejects missing or non-numeric capital', () => {
    for (const v of ['', 'NaN', 'null']) expect(() => parseCompanies(row('', v))).toThrow()
  })
})
