# 00 — JavaScript refresh

TypeScript is JavaScript plus a type system. If JS is rusty, TS will feel like two subjects at once. This module is only the JS you need for the rest of the course.

Python analog: this is “remember how the language works” before you lean on type hints.

## Values and bindings

```js
const title = "News Central"; // cannot reassign
let searchTerm = "";          // can reassign
```

Prefer `const`. Use `let` when you must reassign. Do not use `var`.

Python: `const` is closer to a name you do not rebind. Objects and arrays behind `const` are still mutable, like a Python list bound to a name you never reassign.

## Functions

```js
function headline(title) {
  return title.toUpperCase();
}

const headline2 = (title) => title.toUpperCase();
```

Arrow functions do not have their own `this`. In this course, prefer arrows for callbacks and `function` when you want a named declaration.

Default and rest parameters work like Python:

```js
function search(term = "world", ...tags) {
  return { term, tags };
}
```

## Objects, arrays, destructuring

```js
const article = { title: "A", description: "B" };
const { title, description } = article;

const categories = ["sports", "gaming"];
const [first, second] = categories;
const more = [...categories, "cars"];
```

Spread (`...`) copies arrays/objects. It is shallow (same as `{**d}` / `[*xs]` thinking in Python).

## Truthiness

These are all falsy: `false`, `0`, `""`, `null`, `undefined`, `NaN`.

Everything else is truthy, including `[]` and `{}`.

`null` means “empty on purpose.” `undefined` means “nobody set this.” You will treat them carefully in module 04.

## Modules

```js
// headlines.js
export function formatTitle(title) {
  return title.trim();
}

// app.js
import { formatTitle } from "./headlines.js";
```

Default export: `export default function App() {}` then `import App from "./App.js"`. Prefer **named** exports. They are easier to rename and find.

This course uses ES modules (`import` / `export`). Python analog: `from headlines import format_title`.

## Promises and async/await

Your news app already uses `.then()`. Prefer `async`/`await` — it is the same idea as Python’s `async`/`await`.

```js
async function loadHeadlines() {
  const response = await fetch("https://example.com/news");
  const data = await response.json();
  return data.articles;
}
```

`fetch` does not throw on HTTP 404. You check `response.ok` yourself. We type this properly in module 09.

## `this` in one paragraph

In a Vue 2 `methods` object, `this` is the component instance. Inside a nested `function () {}`, `this` can change, which is why `app.js` does `let self = this`. Arrow functions keep the outer `this`, so you can write `fetch(...).then((data) => { this.articles = data.articles })` instead.

You do not need to master `this` to learn TypeScript. Remember: **arrow functions inherit `this`; `function` may not.**

## What to do now

1. Read `examples.ts` (it is TypeScript with almost no extra types — valid JS is valid TS).
2. Complete `exercises.ts`.
3. Run: `npm run run -- ./00-javascript-refresh/exercises.ts`
