import type { Equal, Expect } from "../lib/type-tests.ts";

export const topics = ["sports", "gaming", "cars"] as const;

// 1. A union of the literal topic strings, derived from `topics`.
export type Topic = unknown;

// 2. Make every property of T optional (your own Partial).
export type MyPartial<T> = unknown;

// 3. If T is a Promise, unwrap it; otherwise keep T.
export type Awaitedish<T> = unknown;

// 4. Pull the `type` field out as a union of literals.
export type NewsEvent =
  | { type: "headlines" }
  | { type: "search"; term: string };

export type NewsEventType = unknown;

type _checks = [
  Expect<Equal<Topic, "sports" | "gaming" | "cars">>,
  Expect<Equal<MyPartial<{ title: string }>, { title?: string }>>,
  Expect<Equal<Awaitedish<Promise<string>>, string>>,
  Expect<Equal<Awaitedish<number>, number>>,
  Expect<Equal<NewsEventType, "headlines" | "search">>,
];
