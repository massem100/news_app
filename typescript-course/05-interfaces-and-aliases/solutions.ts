import type { Equal, Expect } from "../lib/type-tests.ts";

export interface Source {
  id: string | null;
  name: string;
}

export interface Timestamps {
  publishedAt: string;
}

export interface Article extends Timestamps {
  source: Source;
  title: string;
  url: string;
  urlToImage: string | null;
}

export type ApiOutcome =
  | { ok: true; articles: Article[] }
  | { ok: false; error: string };

export type Category = "entertainment" | "sports" | "gaming" | "cars";
export type Selection = Record<Category, boolean>;

export function pickedCount(selection: Selection): number {
  return (Object.values(selection) as boolean[]).filter(Boolean).length;
}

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
