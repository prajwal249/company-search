# Company search
Search 600 made-up companies by current name, old name or company number.

`npm install`, then `npm run dev`, `npm test` or `npm run build` (Node 22).

## Flow
`data/companies.csv` is validated and converted to JSON at build time (`scripts/parse.ts`). The JSON ships inside the JavaScript bundle (about 88 KB gzipped), and `src/search` filters and ranks it in the browser.

## Ranking
1. Exact company number (6 or more characters also match partially).
2. Exact name, then name prefix. Old names rank just below current names. `Pvt`/`Ltd` are read as `Private`/`Limited`, and brackets and punctuation are ignored.
3. Words in any order, then typo matches (one edit for words of 4–7 letters, two for longer).
4. A number with one wrong or swapped character, labelled for checking.

Ties: Active first, then most recently incorporated. Cards show number, status, state, date and capital to separate near-twins. A notice appears when a filter hides a closer match.

## Trade-offs
A custom scorer instead of Fuse.js: predictable order and explainable reasons, but we maintain the typo rules. No backend: simple to host, but every visitor downloads the whole list.

## Known limitations
- Only the first 100 characters of a query are searched.
- Short words (under 4 letters) get no typo tolerance.
- A mistyped partial number finds nothing.
- Not designed for millions of records.

## Deploy
Vercel: import the repo (Vite preset). GitHub Pages: set Settings → Pages → Source to GitHub Actions.
