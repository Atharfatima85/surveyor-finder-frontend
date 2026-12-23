# Nearest Surveyor website

Finds surveyors near a UK address, in order of driving distance. React 19, Vite, Tailwind CSS 4, React Router. The API is in `../backend`; its contract is in `../backend/docs/API.md` and the design rules are in `../backend/docs/DESIGN.md`.

## Development

Needs Node.js 22.12 or newer and the API running on http://localhost:3003.

```
npm install
npm run dev
```

The website is then on http://localhost:5173 and passes `/api` on to the API.

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run lint` | Checks the code with oxlint |
| `npm run build` | Writes the website to `../backend/public`, where the API serves it. Everything in that folder is replaced. On Vercel it writes to `dist` |

## Settings

Copy `.env.example` to `.env`. Values are read when the website is built.

| Name | Meaning |
|---|---|
| `VITE_SUPPORT_EMAIL` | Contact address on the privacy and account deletion pages. Without it the contact line is left out |

## Vercel

On Vercel the website is a project of its own. `vercel.json` has its settings and `api/proxy.js` passes `/api` on to the backend project. Steps and variables: `../backend/docs/VERCEL.md`.

## Where things are

| Folder | Content |
|---|---|
| `src/api` | Requests, access token and its renewal |
| `src/session` | Who is signed in, and which pages they may open |
| `src/components` | Shared parts: buttons, fields, dialogs, layout |
| `src/features` | One folder for each part of the website |
| `src/lib` | Small helpers and hooks |

The access token is kept in memory only. The refresh token is in an httpOnly cookie that scripts cannot read.

## Mobile app

`mobile/` is a separate Expo project with its own `package.json`. Run `npm install` inside that folder. The website's lint, development server and build ignore it.
