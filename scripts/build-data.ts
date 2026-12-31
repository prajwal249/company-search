import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { parseCompanies } from './parse'
const rows = parseCompanies(readFileSync('data/companies.csv', 'utf8'))
mkdirSync('src/data', { recursive: true })
writeFileSync('src/data/companies.json', JSON.stringify(rows))
