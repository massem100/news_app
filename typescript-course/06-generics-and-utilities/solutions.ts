import type { Equal, Expect } from "../lib/type-tests.ts";

export type Article = {
  title: string;
  url: string;
  description?: string;
  urlToImage: string | null;
};

export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export function first<T>(items: T[]): T | undefined {
  return items[0];
}

export function titleOf<T extends { title: string }>(item: T): string {
  return item.title;
}

export type ArticleCard = Pick<Article, "title" | "url" | "urlToImage">;

export type ArticleDraft = Partial<Article>;

export function pluck<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

type _checks = [
  Expect<
    Equal<
      Result<string>,
      { ok: true; data: string } | { ok: false; error: string }
    >
  >,
  Expect<Equal<ReturnType<typeof first<number>>, number | undefined>>,
  Expect<Equal<ArticleCard, Pick<Article, "title" | "url" | "urlToImage">>>,
  Expect<Equal<ArticleDraft, Partial<Article>>>,
  Expect<Equal<ReturnType<typeof pluck<Article, "url">>, string>>,
];
