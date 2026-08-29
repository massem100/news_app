# 11 — Reading real TypeScript

Fluency is half writing, half **reading**. This module is a small typed news helper library. Do not change it. Read it the way you would a teammate’s pull request.

The library lives in `library/`. It is the data layer your Vue app never extracted: types, a payload guard, a client, and filtering.

## How to read a TypeScript file

1. **Start at the types.** `types.ts` is the table of contents.
2. **Hover instead of guessing.** If a generic is confusing, hover a call site in `examples.ts`.
3. **Follow imports.** `import type` means “types only.”
4. **Read signatures before bodies.** If you understand `fetchHeadlines(query): Promise<Result<Article[]>>`, the body is details.
5. **Note what is *not* typed.** `fetch` is injected so tests do not need the network. That is a design choice, not a type trick.

## Read in this order

1. `library/types.ts`
2. `library/guards.ts`
3. `library/query.ts`
4. `library/client.ts`
5. `library/filter.ts`
6. `read-along.ts` — answer the questions in comments (write your answers in the file)

Then run:

```powershell
npm run run -- ./11-reading-real-typescript/read-along.ts
```

## What you are training

- Seeing `Result<T>` and knowing it is a discriminated union
- Seeing `<T extends ...>` and not panicking
- Seeing `Pick` / `readonly` and knowing why
- Mapping this back to `app/static/js/app.js` (`articles`, `searchTerm`, `searchNews`)

Module 12 is you writing a slimmer version of this library yourself. Reading first makes that much easier.
