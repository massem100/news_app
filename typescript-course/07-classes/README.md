# 07 — Classes

You can be fluent in TypeScript and barely write classes. Lots of TS is functions + types. You still need to **read** classes, because frameworks and older code use them.

Python analog: a class with annotations and visibility that the compiler actually enforces.

## Fields and constructors

```ts
class SearchSession {
  term: string;
  readonly startedAt: Date;

  constructor(term: string) {
    this.term = term;
    this.startedAt = new Date();
  }
}
```

Shorthand:

```ts
class SearchSession {
  constructor(
    public term: string,
    readonly startedAt: Date = new Date(),
  ) {}
}
```

`public term: string` in the constructor declares and assigns the field in one line.

## Visibility

| Modifier | Who can access |
| --- | --- |
| `public` (default) | everyone |
| `protected` | this class and subclasses |
| `private` | only this class (compile-time only) |
| `#field` | true runtime privacy (JS private fields) |

`private` is erased when compiled. `#field` stays private in the generated JavaScript. For application code, `private` is enough.

There is no `self`. It is always `this`.

## `implements` and `extends`

```ts
interface Loader {
  load(): Promise<string[]>;
}

class MemoryLoader implements Loader {
  constructor(private titles: string[]) {}
  load() {
    return Promise.resolve(this.titles);
  }
}
```

`extends` is inheritance, same idea as Python. Prefer composition (pass a helper in) unless you have a real hierarchy.

## Parameter properties vs plain objects

If you only need a bag of data, use a `type` / `interface`. Use a class when you have **behavior** (methods, internal state that changes).

Your Vue 2 components are class-like objects (`data`, `methods`). In modern TS/Vue they become typed objects or `<script setup>` — still not always classes.

## `this` types (recognize)

```ts
class Pager {
  page = 1;
  next(this: Pager) {
    this.page += 1;
    return this;
  }
}
```

You will see `this: void` on callbacks that must not use `this`. Rare in your own code.

## What to do now

Write a small `NewsCache` class. Keep it short — the goal is comfort, not OOP design.
