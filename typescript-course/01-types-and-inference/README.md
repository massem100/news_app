# 01 — Types and inference

This is the first real TypeScript lesson. After it, you should be able to annotate a value, read what the editor inferred, and explain `any` vs `unknown`.

## The point of types

A type is a promise about what a value can be. TypeScript checks the promise **before** the program runs. If you keep the promise, whole classes of bugs disappear (passing a number to a function that needs an article, forgetting a field, mixing `null` into a string).

Python analog: type hints + a checker like Pyright. TS is that workflow, but it is the default.

## Primitive types

```ts
const page: number = 1;
const query: string = "sports";
const done: boolean = false;
```

There is no `int` vs `float`. Both are `number`. There is no `char`. Big integers are `bigint` (you will rarely need it).

Literal types are more specific than the primitive: `"sports"` is a string, but it is only that one string. `const name = "Ada"` is the literal `"Ada"`. That is useful later for unions.

`string` and `String` are different. Always use the lowercase primitive: `string`, `number`, `boolean`.

## Inference

```ts
const query = "sports"; // inferred as "sports" (literal)
let page = 1;           // inferred as number
```

If the right-hand side makes the type obvious, **do not annotate**. Annotate:

- function parameters (inference cannot see what callers will pass)
- function returns when you want the public contract locked down
- empty arrays: `const articles: string[] = []` (otherwise it becomes `never[]`)

```ts
let count = 0;        // number
count = "zero";       // error — you promised a number
```

`const flag = true` is inferred as the literal `true`, not `boolean`. `boolean` means “true or false.” A `let` that is only ever set to `true` can still narrow to `true`. Comparisons like `Math.random() > 0.5` are actually `boolean`.

## `any`, `unknown`, `never`

| Type | Meaning | Use |
| --- | --- | --- |
| `any` | Turn the checker off for this value | Almost never |
| `unknown` | “I have a value, I have not proven what it is” | Untrusted input, `JSON.parse` |
| `never` | This can never happen | Exhaustiveness checks (module 04) |

```ts
function handle(data: unknown) {
  // data.toUpperCase(); // error
  if (typeof data === "string") {
    data.toUpperCase(); // ok — narrowed
  }
}
```

Python analog: `any` is like skipping hints and also disabling the checker. `unknown` is like `object` that you must `isinstance` before using.

## Arrays

```ts
const titles: string[] = ["A", "B"];
const also: Array<string> = ["A", "B"]; // same thing
```

## Type aliases (preview)

```ts
type ArticleId = string;
```

A type alias is just a name for a type. You will live in aliases and interfaces from module 05 on.

## Type vs value

These are different worlds that share names:

```ts
type Article = { title: string };
const article: Article = { title: "Hi" };
```

`type Article` exists only for the compiler. `const article` exists at runtime. After compile, types vanish. You cannot `console.log(Article)`.

Python analog: `Article` as a `TypedDict` vs an actual dict at runtime.

## Hover everything

In the editor, hover a variable. The popup is the truth. If it says `any`, you lost type safety. If it says `string | undefined`, you must handle both.

## What to do now

Complete `exercises.ts`. The `Expect<Equal<...>>` lines turn green when your types match. Hover them if they are red.
