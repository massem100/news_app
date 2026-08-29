# 02 — Functions

Most TypeScript you write is typing functions. Get this module solid.

## Parameters and returns

```ts
function summarize(title: string, max = 80): string {
  return title.slice(0, max);
}
```

- Parameters need annotations (the compiler cannot see callers in advance).
- Default values (`max = 80`) infer the parameter type from the default.
- Return types can be inferred, but writing them on exported functions is a good habit: you lock the contract.

Python analog: `def summarize(title: str, max: int = 80) -> str`.

## Optional parameters

```ts
function search(term: string, language?: string) {
  return language ? `${term}:${language}` : term;
}
```

`language?` means `string | undefined`. It must come after required parameters.

Optional (`x?: T`) is not the same as `x: T | null`. Optional means the argument may be omitted. `null` is a value you must pass on purpose.

## Rest parameters

```ts
function joinTitles(...titles: string[]): string {
  return titles.join(" | ");
}
```

## Function types

You can name the shape of a function, like Python’s `Callable`.

```ts
type Formatter = (title: string) => string;

const shout: Formatter = (title) => title.toUpperCase();
```

Callbacks:

```ts
function mapTitles(titles: string[], fn: (title: string) => string): string[] {
  return titles.map(fn);
}
```

## `void` vs `undefined` vs `never`

| Return type | Meaning |
| --- | --- |
| `void` | We ignore the return. The function may return something; callers must not use it. Used for callbacks. |
| `undefined` | It actually returns `undefined`. |
| `never` | It never finishes (always throws, or infinite loop). |

```ts
function crash(message: string): never {
  throw new Error(message);
}
```

## Contextual typing

```ts
const titles = ["A", "B"];
titles.map((title) => title.toLowerCase());
```

You did not type `title`. TypeScript saw `.map` on `string[]` and knew `title` is `string`. That is contextual typing. Hover `title` to see it.

## Overloads (recognize, rarely write)

```ts
function load(id: number): Article;
function load(slug: string): Article;
function load(key: number | string): Article {
  /* implementation */
}
```

You will *read* overloads in library `.d.ts` files. You almost never need to write them. Prefer a union parameter or two named functions.

## What to do now

Complete `exercises.ts`. Hover each function after you type it. If a parameter is `any`, you missed an annotation.
