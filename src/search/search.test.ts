import { describe, expect, it } from 'vitest'
import data from '../data/companies.json'
import { search } from './search'
const names = (q: string) => search(data, q).map(r => r.company.name)
describe('search', () => {
  it('finds a company by old name', () => expect(names('Everline Foods')).toContain('Quillon Agro India Private Limited'))
  it('tolerates typos', () => expect(names('Arohan Stels')[0]).toBe('Aarohan Steels Private Limited'))
  it('matches a partial number', () => expect(search(data, 'U63241UP2023')[0].company.number).toBe('U63241UP2023PTC100000'))
  it('returns nothing for junk', () => expect(search(data, '@@@@')).toEqual([]))
  it('survives very long input', () => expect(search(data, 'x'.repeat(5000))).toEqual([]))
  it('ranks an exact number first', () => expect(search(data, 'U63241UP2023PTC100000')[0].score).toBe(0))
  it('allows a missing space', () => expect(names('AarohanSteels')[0]).toBe('Aarohan Steels Private Limited'))
  it('marks an old-name match', () => expect(search(data, 'Everline Foods').find(r => r.field === 'oldName')).toBeTruthy())
})
