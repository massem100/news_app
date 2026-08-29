# TypeScript fluency course

A path from **rusty JavaScript + Python memory** to **reading and writing TypeScript comfortably**. You do not need prior TypeScript.

The news app in the parent folder is left alone until the last two modules. Early lessons use the same domain (articles, categories, search) so the capstone feels familiar, not like a new project.

## What “fluent” means here

You are fluent when you can do all of this without hunting a tutorial every time:

1. Read a `.ts` file and know what the types are *for*.
2. Add types to a function, object, or API response and trust the compiler.
3. Fix a red squiggle by changing the *types or the data*, not by slapping `any` on it.
4. Use unions, narrowing, generics, and `async`/`Promise` the way working TS codebases do.
5. Open someone else’s TypeScript and follow it.

You do not need to write advanced “type gymnastics.” That is a separate hobby. This course trains **application TypeScript**.

## How this maps to Python

| Python | TypeScript |
| --- | --- |
| `x: int` | `x: number` |
| `str \| None` | `string \| null` or `string \| undefined` |
| `list[Article]` | `Article[]` |
| `dict[str, int]` | `Record<string, number>` |
| `TypedDict` / dataclass | `interface` or `type` |
| `TypeVar("T")` | `<T>` |
| `isinstance(x, str)` | `typeof x === "string"` |
| `Optional[T]` | `T \| undefined` (or `T \| null`) |
| `NotImplemented` / empty never-return | `never` |
| `object` (uselessly wide) | `any` — avoid both |

TypeScript’s types are **erased at runtime**. Python type hints are also erased, but TS is stricter and the editor enforces them as you type. Treat the red squiggle as a teacher, not a scold.

## How to study (do this, not “read and nod”)

Each module is one sitting of about **60–90 minutes**.

1. Read the module `README.md`. Type the short examples into a scratch file if a sentence does not click.
2. Open `exercises.ts`. It is *supposed* to show errors until you finish. That is the lesson.
3. Do not open `solutions.ts` until you have a real attempt, or you are stuck for more than 15 minutes.
4. After you finish, close both files and rewrite the two hardest exercises from memory in a new scratch file.
5. Run the file when it has a `main` or `console.log` section:

```powershell
cd typescript-course
npm run run -- ./00-javascript-refresh/exercises.ts
```

**Daily minimum if you want fluency:** 45 minutes of *writing* TypeScript, 5 days a week. Reading alone will not do it.

When the editor complains, read the error from the bottom up. The last line is usually the real mismatch (“Type `X` is not assignable to type `Y`”).

## Setup (once)

You need [Node.js](https://nodejs.org/) 20 or newer. Then:

```powershell
cd typescript-course
npm install
```

Open this `typescript-course` folder in the editor so TypeScript can see `tsconfig.json`. Install the **TypeScript and JavaScript Language Features** that ship with VS Code / Cursor if they are not already on.

Check that the official answers compile:

```powershell
npm run check:solutions
```

`npm run check` type-checks **everything**, including unfinished exercises, so it will stay red until you complete them. That is expected.

## Schedule

Assume **5–7 hours per week**. Faster is fine if the exercises still feel easy the next day. If a module takes two sittings, take two sittings.

| Week | Modules | Goal |
| --- | --- | --- |
| 1 | 00, 01 | Modern JS feels familiar. You can annotate values and read inference. |
| 2 | 02, 03 | Functions and data shapes (the 80% of daily TS). |
| 3 | 04, 05 | Unions, narrowing, interfaces — this is where TS “clicks.” |
| 4 | 06, 07 | Generics and classes without fear. |
| 5 | 08, 09 | You can *read* advanced types and type real async I/O. |
| 6 | 10, 11, 12 | Tooling, reading a small library, typed news module. Then optionally type your Vue news app. |

If you only have three weeks, do **00–06** and **09 + 12**. Skip classes and advanced type-level material until you need them.

## Module index

| # | Folder | You will be able to |
| --- | --- | --- |
| 00 | [javascript-refresh](./00-javascript-refresh/README.md) | Write modern JS again (the language TS is built on) |
| 01 | [types-and-inference](./01-types-and-inference/README.md) | Name types, trust inference, avoid `any` |
| 02 | [functions](./02-functions/README.md) | Type parameters, returns, callbacks |
| 03 | [objects-arrays-tuples](./03-objects-arrays-tuples/README.md) | Model records and lists the TS way |
| 04 | [unions-and-narrowing](./04-unions-and-narrowing/README.md) | Handle “this or that” data safely |
| 05 | [interfaces-and-aliases](./05-interfaces-and-aliases/README.md) | Design types you can reuse |
| 06 | [generics-and-utilities](./06-generics-and-utilities/README.md) | Write functions that work for many types |
| 07 | [classes](./07-classes/README.md) | Read and write typed classes |
| 08 | [advanced-types-for-readers](./08-advanced-types-for-readers/README.md) | Recognize mapped/conditional types in the wild |
| 09 | [async-and-apis](./09-async-and-apis/README.md) | Type `fetch`, `Promise`, and errors |
| 10 | [tooling](./10-tooling/README.md) | Know what `tsconfig`, modules, and `.d.ts` files are |
| 11 | [reading-real-typescript](./11-reading-real-typescript/README.md) | Read a small typed news helper library |
| 12 | [capstone-typed-news](./12-capstone-typed-news/README.md) | Build a typed news module; optional path back to the Vue app |

Track checkboxes in [progress.md](./progress.md).

## How the news app fits

Your existing app (`app/static/js/app.js`) is Vue 2 **JavaScript**. It already does the interesting work: fetch headlines, search, render articles.

- Modules **01–09** practice on that domain (article, category, search).
- Module **11** is a typed version of the *data layer* to read.
- Module **12** is you writing that data layer.
- After 12, [apply-to-news-app.md](./12-capstone-typed-news/apply-to-news-app.md) shows how to move those types toward the Flask/Vue app without rewriting everything at once.

Do not start by converting the Vue app. Learn the language first.

## Rules that will make you faster

1. **Never type `any` unless a lesson asks you to.** Use `unknown` if you truly do not know yet.
2. **Let inference work.** `const name = "Ada"` is already a `string`. Do not annotate everything.
3. **Model the data you actually have**, not the data you wish you had. If the API can omit `urlToImage`, the type must allow that.
4. **Narrow before you use.** If something is `string | null`, check for `null` before calling `.toUpperCase()`.
5. **Read errors.** Hover the red text. The compiler is describing a mismatch, not being cryptic for fun.

## If you get stuck

1. Hover the error. Write down “I have X, it wants Y.”
2. Re-read the matching section of that module’s README.
3. Look at `examples.ts` in the same folder (when present).
4. Open `solutions.ts` for *one* exercise, then close it and redo that exercise.

Official handbook (use as a dictionary, not a course): [https://www.typescriptlang.org/docs/handbook/](https://www.typescriptlang.org/docs/handbook/)
