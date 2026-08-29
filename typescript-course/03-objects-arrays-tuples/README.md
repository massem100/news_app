# 03 — Objects, arrays, tuples

Your news app is a pile of objects: articles with `title`, `description`, `urlToImage`. Typing those shapes is everyday TypeScript.

## Object types

```ts
type Article = {
  title: string;
  description: string;
  urlToImage: string | null;
};
```

Python analog: a `TypedDict` or a dataclass. TS types do not exist at runtime, so there is no constructor unless you also write a class or factory.

Extra properties are checked when you pass an **object literal**:

```ts
const a: Article = { title: "A", description: "B", urlToImage: null, oops: 1 };
// error: 'oops' does not exist
```

That is excess property checking. It catches typos (`titel` vs `title`).

## Optional and readonly

```ts
type Article = {
  readonly id: string;      // cannot reassign after create
  title: string;
  description?: string;     // may be missing
};
```

`description?` means the property can be absent. The value type is `string | undefined`.

`readonly` is only a compile-time flag. At runtime the object is still mutable.

## Index signatures

When keys are not known ahead of time:

```ts
type Counts = {
  [category: string]: number;
};

const counts: Counts = { sports: 4, gaming: 2 };
```

Prefer a defined list of keys when you know them. Index signatures are for dictionaries.

Python analog: `dict[str, int]`.

## Arrays vs tuples

```ts
const tags: string[] = ["a", "b"];          // any length, all strings
const pair: [string, number] = ["page", 1]; // fixed length, mixed types
```

Tuples are useful for small fixed pairs (like Python tuples). For records with names, use an object type. `{ page: number }` is clearer than `[number]`.

`as const` makes a tuple of literal types:

```ts
const categories = ["sports", "gaming", "cars"] as const;
// type: readonly ["sports", "gaming", "cars"]
```

## Nested data

Type the inside first, then compose:

```ts
type Source = { id: string | null; name: string };

type Article = {
  source: Source;
  title: string;
  url: string;
};
```

This matches NewsAPI’s shape (the API your Vue app already calls).

## Optional chaining and nullish coalescing

```ts
article.source?.name;
article.urlToImage ?? "/images/placeholder.png";
```

`?.` stops if the left side is `null` or `undefined`. `??` uses the right side only for `null`/`undefined` (not for `""` or `0`). Your `app.js` already does `article.urlToImage ? article.urlToImage : placeholder` — `??` is the TS-era version when `""` should also fall back.

## What to do now

Model a NewsAPI-like article in `exercises.ts`. This is the same data your existing app stores in `articles: []`.
