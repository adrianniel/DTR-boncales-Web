# DTR Boncales Web

The web app of the time in / time out (DTR) system for the Boncales businesses. Employees scan the QR code on the wall of the store and type their ID number. The owner sees who is on duty, checks requests, fixes records and sees what to pay.

> **Status:** the screens are ready and tested on a computer. Not online yet, and not yet tried on real phones in a store.

## Tech stack

React 19, TypeScript, Vite 7, React Router 7. The API lives in a separate private repository.

## Run it

Needs Node.js 22 or newer and the API running on port 3003.

```bash
cp .env.example .env
npm install
npm run dev        # http://localhost:5176
```

| Command | What it does |
|---|---|
| `npm run build` | Type check and production build into `dist/` |
| `npm run lint` | ESLint |
| `npm test` | Tests of the helpers for time, days, money and Excel files |

The camera works only on `localhost` or over HTTPS. Time in and time out work only on the store WiFi, which the owner sets on the Businesses page.

## Where things are

| Folder | What it does |
|---|---|
| `src/pages/employee` | Time in, time out, ask to fix a time, my hours |
| `src/pages/owner` | On duty, requests, hours, payday, employees, businesses; loaded only for the owner |
| `src/ui` | Parts used by many pages: clock, logo, icons, fields, QR image |
| `src/lib` | Time, days, money and Excel helpers |
| `src/styles` | Colors and sizes in `tokens.css`, then one file for each kind of page |

## License

See [LICENSE](LICENSE).
