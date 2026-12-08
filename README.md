# Bahman dashboard

A Next.js dashboard that combines three data views: a games catalog backed by RAWG, product browsing with DummyJSON, and a user directory. It demonstrates searchable lists, detail pages and a locally persisted sign-in flow.

## Start locally

Set `NEXT_PUBLIC_RAWG_API_KEY` in `.env.local` for the games integration. This is a browser-visible key. From the repository root:

```sh
npm ci
npm run dev
```

Open `http://localhost:3000/login`. The local [login service](services/auth.service.ts) accepts non-empty credentials and creates a demo identity. Use fictitious values. The [auth store](store/auth.store.ts) persists that identity in the browser.

## Explore the views

| Route | What to inspect |
| --- | --- |
| `/dashboard` | Dashboard shell and navigation |
| `/games` and `/games/[slug]` | Browse games and inspect a selected title |
| `/products` and `/products/[id]` | Product listing and details |
| `/users` | User list and its search controls |

The [dashboard routes](app/%28dashboard%29) contain the page implementations. [Services](services) and [API helpers](lib) contain the data access code. The middleware checks an `auth-token` cookie on dashboard navigation, while the demo store persists client state. These are separate mechanisms to inspect if a login redirects unexpectedly.
