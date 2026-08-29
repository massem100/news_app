# 04 — Unions and narrowing

This is the module that makes TypeScript feel different from “Python with colons.” If you become fluent at narrowing, you can read most application TS.

## Unions

```ts
type Status = "ok" | "error";
type Id = string | number;
```

A union is “one of these.” Python analog: `Literal["ok", "error"]` or `str | int`.

Literal unions (`"sports" | "gaming" | "cars"`) are better than `string` when the set is closed. Your category picker in the Vue app is a closed set pretending to be free text.

## Narrowing

You start with a wide type and prove it is narrower.

```ts
function label(id: string | number) {
  if (typeof id === "string") {
    return id.toUpperCase(); // string
  }
  return id.toFixed(0); // number
}
```

Common guards:

| Guard | Narrows |
| --- | --- |
| `typeof x === "string"` | primitives |
| `x === null` | null |
| `Array.isArray(x)` | arrays |
| `"title" in x` | objects with a property |
| `x instanceof Date` | class instances |
| custom `x is T` | whatever you prove |

Assignment also narrows:

```ts
let term: string | null = "sports";
term = null;
```

## Truthiness narrowing

```ts
function chars(text?: string) {
  if (!text) return 0; // empty string is also caught
  return text.length;
}
```

Be careful: `""` is falsy. If empty string is valid data, check `text === undefined` instead.

## Discriminated unions

The most important pattern in TypeScript. Give every variant a shared field with a different literal.

```ts
type Ok = { status: "ok"; articles: string[] };
type Err = { status: "error"; message: string };
type Result = Ok | Err;

function titles(result: Result): string[] {
  if (result.status === "ok") {
    return result.articles;
  }
  throw new Error(result.message);
}
```

After `result.status === "ok"`, TS knows `articles` exists and `message` does not.

Python analog: a union of TypedDicts with a literal `status` field, or a sealed dataclass hierarchy.

This is how you should type API responses, UI state, and “success or fail” results. Your NewsAPI calls return either articles or an error payload — a discriminated union is the honest model.

## Exhaustiveness with `never`

```ts
type Category = "sports" | "gaming" | "cars";

function icon(category: Category): string {
  switch (category) {
    case "sports":
      return "⚽";
    case "gaming":
      return "🎮";
    case "cars":
      return "🚗";
    default: {
      const missed: never = category;
      return missed;
    }
  }
}
```

If someone adds `"science"` to `Category`, `missed` errors until you handle it. That is the point.

## Type predicates

```ts
function isString(value: unknown): value is string {
  return typeof value === "string";
}
```

`value is string` tells the compiler that a `true` return means `value` is a `string`. Use these when `typeof` / `in` are not enough.

## What to do now

`exercises.ts` models a news fetch that can succeed or fail — the situation `app.js` currently ignores (it assumes `data.articles` always exists).
