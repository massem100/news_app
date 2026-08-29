import type { Equal, Expect } from "../lib/type-tests.ts";

export type Article = {
  title: string;
  url: string;
  description?: string;
  urlToImage: string | null;
};

// 1. Generic wrap for "ok or error".
export type Result<T> = unknown;

// 2. Return the first item, or undefined if empty.
export function first(items) {
  return items[0];
}

// 3. Only accept values that have a title.
export function titleOf(item) {
  return item.title;
}

// 4. Use Pick so a card is only title + url + urlToImage.
export type ArticleCard = unknown;

// 5. A draft is a Partial Article (everything optional).
export type ArticleDraft = unknown;

// 6. pluck(obj, key) returns obj[key], typed correctly.
export function pluck(obj, key) {
  return obj[key];
}

type _checks = [
  Expect<Equal<Result<string>, { ok: true; data: string } | { ok: false; error: string }>>,
  Expect<Equal<ReturnType<typeof first<number>>, number | undefined>>,
  Expect<Equal<ArticleCard, Pick<Article, "title" | "url" | "urlToImage">>>,
  Expect<Equal<ArticleDraft, Partial<Article>>>,
  Expect<Equal<ReturnType<typeof pluck<Article, "url">>, string>>,
];
