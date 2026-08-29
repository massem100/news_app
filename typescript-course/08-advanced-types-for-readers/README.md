# 08 — Advanced types for readers

You do not need to write these on day one. You **will** see them in library code and in `node_modules/*.d.ts`. Fluency includes “I recognize this and can hover it,” not “I invent new type-level programs.”

If a paragraph feels dense, hover the examples in `examples.ts` and move on. Come back after module 11.

## `satisfies`

```ts
const labels = {
  sports: "Sports",
  gaming: "Gaming",
} satisfies Record<string, string>;
```

`satisfies` checks that the value matches a type **without widening** the value’s type. You still get autocomplete for `"sports" | "gaming"`. Contrast with `const labels: Record<string, string> = ...`, which forgets the keys.

## `const` assertions

```ts
const categories = ["sports", "gaming"] as const;
// readonly ["sports", "gaming"]
```

Without `as const`, that is `string[]`. With it, you get literal types. Useful for closed lists.

## Mapped types (the idea)

`Partial<T>` is a mapped type: “for each key of T, make it optional.”

```ts
type Optional<T> = {
  [K in keyof T]?: T[K];
};
```

`[K in keyof T]` means “loop over the keys.” You will read this. Writing your own is optional.

## Conditional types (the idea)

```ts
type IsString<T> = T extends string ? true : false;
```

This is a ternary **on types**. Libraries use it to compute types from other types.

A pattern you will see:

```ts
type Unwrap<T> = T extends Promise<infer U> ? U : T;
```

`infer U` means “figure out the inner type.” `Unwrap<Promise<Article>>` is `Article`. That is how `Awaited<T>` works.

## Template literal types (recognize)

```ts
type EventName = `on${Capitalize<"click" | "load">}`;
// "onClick" | "onLoad"
```

Frameworks use these for event names. You rarely write them.

## Discriminated unions + mapping (the payoff)

```ts
type Event =
  | { type: "search"; term: string }
  | { type: "select"; category: string };

type EventType = Event["type"]; // "search" | "select"
```

Indexed access on a union gives you the union of those properties. Handy.

## What “fluent” looks like here

When you see `T extends Foo ? Bar : Baz` in a `.d.ts` file:

1. Hover `T`.
2. Ask “what is the input type, what is the output type?”
3. Do not expand the whole thing in your head if hover already answered you.

Stop if you are tempted to write a 20-line type to avoid a 5-line function. Application TS prefers boring types.

## What to do now

`exercises.ts` asks you to *complete* small types, not invent a type system. `examples.ts` is for hovering.
