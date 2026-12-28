# DTR Boncales Web

The web app of the time in / time out (DTR) system for the Boncales businesses. It records duty hours only; it does not compute pay.

> **Status:** starting point. One placeholder page. The features and design come after the requirements.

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

## License

See [LICENSE](LICENSE).
