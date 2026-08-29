# 12 — Capstone: a typed news module

You write the data layer. This is the fluency check: types, unions, generics, async, and modules in one place.

Do **not** copy-paste module 11. Use it as a reference if you are stuck, then close it.

## What to build

In `src/`, implement the function **bodies**. Types and signatures are already sketched so `main.ts` type-checks.

| File | Responsibility |
| --- | --- |
| `src/types.ts` | You may tighten these; they must stay honest to NewsAPI |
| `src/parse.ts` | `parseNewsPayload(data: unknown): NewsPayload \| null` |
| `src/news.ts` | `getHeadlines`, `searchNews`, `toCards` |
| `src/main.ts` | already written — run it when you are done |

`src/news.ts` receives `fetchImpl` so `main.ts` can stay offline with fixture JSON.

## Rules

- `strict` stays on. No `any`.
- API success vs API error is a discriminated union on `status`.
- Functions that can fail return `Result<T>`, not thrown strings (HTTP/parse errors included).
- `toCards` returns `Pick<Article, "title" | "url" | "urlToImage">[]`.
- Export the types you need; keep internals private if they do not help callers.

## Run

```powershell
npm run run -- ./12-capstone-typed-news/src/main.ts
```

You should see a successful headline list, a search result, an API error, and a bad-payload error.

## When you are done

1. Compare your types to module 11. Differences are fine if they are honest.
2. Open [apply-to-news-app.md](./apply-to-news-app.md) if you want to take this into the Flask/Vue app.
3. Check the box in `progress.md`.

## Optional stretch

- Add `byCategory` once you have a `Category` union.
- Cache results in the `NewsCache` class from module 07.
- Live fetch: pass real `fetch` and a key from `process.env.NEWS_API_KEY` (never hard-code a key).
