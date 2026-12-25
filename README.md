# Next.js Practice Store

A small Next.js (App Router) store for a practice task. It already runs. Your personal task is in **TASK.md**.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

- The app opens on http://localhost:3000
- A mock "external" API runs on http://localhost:4000 (json-server).

To test caching you must use a production build, because `next dev` does not cache like production:

```bash
npm run api            # terminal 1: keep the API running
npm run build          # terminal 2
npm start
```

## Mock API

| Route | What it returns |
|---|---|
| `GET /products` | All products |
| `GET /products/:id` | One product |
| `PATCH /products/:id` | Change a product, e.g. `{ "price": 20 }` |

## Pages

| Page | File |
|---|---|
| `/` products list | `app/page.js` |
| `/products/[id]` product page | `app/products/[id]/page.js` |
| `/admin` change prices | `app/admin/page.js`, `PriceForm.js`, `actions.js` |

All data fetching is in `lib/api.js`.

## How to submit

1. On GitHub, click **Use this template** to make your own copy, then clone it.
2. Commit as you work (small commits with clear messages).
3. Fill in **NOTES.md** if your task asks for it.
4. Send us your repository link.
