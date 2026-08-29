# 10 — Tooling, modules, and declaration files

Language fluency includes the project around the language. This module is short and practical.

## What `tsc` does

`tsc` is the TypeScript compiler. In this course `noEmit` is on, so it **only type-checks**. A bundler (Vite, esbuild) or `tsx` is what actually runs the files.

```powershell
npm run check:solutions
npx tsc --noEmit -p tsconfig.json
```

`tsx` runs a `.ts` file directly (compile-in-memory + execute):

```powershell
npm run run -- ./09-async-and-apis/solutions.ts
```

## `tsconfig.json` — the knobs that matter

You already have a config. The important options:

| Option | Why it matters |
| --- | --- |
| `strict` | Turns on the checks that make TS worth using |
| `noImplicitAny` | Parameters must be typed (part of `strict`) |
| `strictNullChecks` | `null` and `undefined` are not assignable to `string` |
| `target` | Which JS version to emit (we emit nothing) |
| `module` / `moduleResolution` | How `import` is understood |
| `skipLibCheck` | Do not type-check all of `node_modules` (faster) |
| `noEmit` | Check only |

Never turn `strict` off to “make the errors go away.” Fix the types.

## Modules you will see

```ts
import { first } from "./lib";
import type { Article } from "./types";
import * as News from "./news";
```

`import type` is erased at compile time. Use it when you only need a type. It prevents circular-runtime surprises.

Default import: `import Vue from "vue"`. Named: `import { ref } from "vue"`. Prefer named when you have a choice.

## Declaration files (`.d.ts`)

When you install a JS library, types often come from:

- the package itself (`"types"` in its `package.json`), or
- a DefinitelyTyped package: `@types/node`, `@types/react`

A `.d.ts` file describes types **without** implementation. Hover `fetch` and “Go to Definition.” You will land in a `.d.ts`. That is real TypeScript, written for you to read.

If a library has no types, you can write a shim:

```ts
// types/newsapi.d.ts
declare module "imaginary-news-sdk" {
  export function headlines(country: string): Promise<{ title: string }[]>;
}
```

You will not need this in the capstone.

## `any` from JS files

Your news app is `.js`. If you check JS with `allowJs` + `checkJs`, TS infers loosely. Adding a `// @ts-check` at the top of a JS file is a gentle first step before renaming to `.ts`.

## What to do now

1. Open `../tsconfig.json` and write, in your own words, what `strict` and `moduleResolution` do (a sticky note is enough).
2. In the editor, right-click `fetch` in module 09 and go to definition. Skim one function signature.
3. Complete the tiny `exercises.ts` (module resolution + `import type`).
