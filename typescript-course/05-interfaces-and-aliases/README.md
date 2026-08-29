# 05 — Interfaces and type aliases

You already used `type`. `interface` is the other way to name an object shape. Fluency means knowing which to reach for, not memorizing a holy war.

## `type` vs `interface`

```ts
type Article = { title: string };
interface ArticleI { title: string }
```

For an object shape, they behave the same in daily use.

Use **`type`** when you need a union, tuple, or mapped type:

```ts
type Result = Ok | Err;
type Id = string | number;
```

Use **`interface`** when you are describing an object that may be extended, especially a public contract:

```ts
interface Article {
  title: string;
}

interface LabeledArticle extends Article {
  category: string;
}
```

A practical rule for this course: **objects that you extend → interface. Unions and everything else → type.** Either choice is fine if you stay consistent.

Python analog: `interface` ≈ a `Protocol` or a base TypedDict you extend. `type` unions ≈ `Union[...]`.

## Extending and intersecting

```ts
interface Timestamps {
  publishedAt: string;
}

interface Article extends Timestamps {
  title: string;
}

type WithUrl = Article & { url: string };
```

`extends` and `&` both mean “this and that.” Intersection (`&`) is more common with `type`. If two types conflict (one says `id: string`, the other `id: number`), the intersection becomes `never` for that field.

## Declaration merging (read this, do not rely on it)

```ts
interface Window {
  NEWS_API_KEY?: string;
}
```

Interfaces with the same name **merge**. Types do not. Libraries use this to add fields to `Window` or `Express.Request`. If you accidentally reuse an interface name, you get a merge instead of an error. That is why many codebases prefer `type` for app code.

## `implements`

```ts
interface Fetchable {
  load(): Promise<string[]>;
}

class HeadlineClient implements Fetchable {
  load() {
    return Promise.resolve(["A"]);
  }
}
```

`implements` checks that the class matches the interface. It does not exist at runtime.

## Index signatures vs explicit keys

```ts
interface CategoryMap {
  sports: number;
  gaming: number;
}

type OpenCategoryMap = Record<string, number>;
```

`Record<K, V>` is a built-in alias for “keys of type K, values of type V.” Prefer explicit keys when the set is known (`Category` from module 04).

## What to do now

Rebuild the news types with interfaces, then extend them. Same domain, tighter design.
