# 06 — Generics and utility types

Generics are functions (or types) parameterized by other types. If unions were the “click” for safety, generics are the click for reuse.

Python analog: `TypeVar`, `list[T]`, `Callable[[T], U]`.

## Why they exist

```ts
function firstTitle(articles: { title: string }[]): string | undefined {
  return articles[0]?.title;
}
```

That only works for articles. This works for any array:

```ts
function first<T>(items: T[]): T | undefined {
  return items[0];
}

first(["a", "b"]); // string | undefined
first([1, 2]);     // number | undefined
```

`T` is a placeholder. The caller (or inference) fills it in. Hover `first(["a"])` — you will see `T` become `string`.

Name type parameters by meaning when there are several: `TArticle`, `TKey`. A single `T` is fine.

## Constraints

```ts
function titleOf<T extends { title: string }>(item: T): string {
  return item.title;
}
```

`T extends X` means “T must at least be X.” Python analog: a `TypeVar` bound.

Without the constraint, `item.title` is an error — `T` could be `number`.

## Generic types

```ts
type ApiResult<T> =
  | { status: "ok"; data: T }
  | { status: "error"; message: string };

type ArticleResult = ApiResult<Article[]>;
```

Your fetch wrapper in module 09 / 12 will look like this.

## `keyof` and `typeof`

```ts
type Article = { title: string; url: string };
type ArticleKey = keyof Article; // "title" | "url"

const fallback = { image: "/placeholder.png" };
type Fallback = typeof fallback; // { image: string }
```

`keyof` turns an object type into a union of its keys. `typeof` (in type position) takes a **value** and produces its type.

```ts
function pick<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

pick({ title: "A", url: "u" }, "title"); // string
```

`T[K]` is indexed access — “the type of that property.” Python analog: looking up a TypedDict key’s value type.

## Utility types you must know

These ship with TypeScript. You will see them everywhere.

| Utility | Meaning |
| --- | --- |
| `Partial<T>` | all properties optional |
| `Required<T>` | all properties required |
| `Pick<T, K>` | keep only keys K |
| `Omit<T, K>` | drop keys K |
| `Record<K, V>` | dict from K to V |
| `Readonly<T>` | all properties readonly |
| `NonNullable<T>` | drop `null` and `undefined` |
| `ReturnType<F>` | what function F returns |
| `Parameters<F>` | tuple of F’s parameters |

```ts
type ArticleDraft = Partial<Article>;
type ArticleCard = Pick<Article, "title" | "url" | "urlToImage">;
type ArticleNoImage = Omit<Article, "urlToImage">;
```

You do not need to write these utilities yourself. You need to **reach for them** instead of copying an interface and deleting fields by hand.

## What to do now

Write a few generic helpers and apply `Pick` / `Partial` to the news types.
