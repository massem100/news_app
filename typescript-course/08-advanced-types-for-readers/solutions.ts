import type { Equal, Expect } from "../lib/type-tests.ts";

export const topics = ["sports", "gaming", "cars"] as const;

export type Topic = (typeof topics)[number];

export type MyPartial<T> = {
  [K in keyof T]?: T[K];
};

export type Awaitedish<T> = T extends Promise<infer U> ? U : T;

export type NewsEvent =
  | { type: "headlines" }
  | { type: "search"; term: string };

export type NewsEventType = NewsEvent["type"];

type _checks = [
  Expect<Equal<Topic, "sports" | "gaming" | "cars">>,
  Expect<Equal<MyPartial<{ title: string }>, { title?: string }>>,
  Expect<Equal<Awaitedish<Promise<string>>, string>>,
  Expect<Equal<Awaitedish<number>, number>>,
  Expect<Equal<NewsEventType, "headlines" | "search">>,
];
