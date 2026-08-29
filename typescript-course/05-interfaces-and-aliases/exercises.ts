import type { Equal, Expect } from "../lib/type-tests.ts";

// 1. Interface for a source.
export interface Source {
  id: string | null;
  name: string;
}

// 2. Article extends a timestamps interface. Fill both.
export interface Timestamps {
  // publishedAt: string
}

export interface Article extends Timestamps {
  source: Source;
  title: string;
  url: string;
  urlToImage: string | null;
}

// 3. A union alias for API outcomes.
export type ApiOutcome = unknown;

// 4. Record of selected categories → whether the user picked them.
export type Category = "entertainment" | "sports" | "gaming" | "cars";
export type Selection = unknown;

export function pickedCount(selection: Selection): number {
  throw new Error("not implemented");
}

// 5. Anything that can render a card. Article should be assignable to it.
export interface CardView {
  title: string;
  url: string;
}

export function cardHref(item: CardView): string {
  return item.url;
}

type _checks = [
  Expect<Equal<Timestamps, { publishedAt: string }>>,
  Expect<
    Equal<
      ApiOutcome,
      { ok: true; articles: Article[] } | { ok: false; error: string }
    >
  >,
  Expect<Equal<Selection, Record<Category, boolean>>>,
];
