import type { Equal, Expect } from "../lib/type-tests.ts";

export type Source = {
  id: string | null;
  name: string;
};

export type Article = {
  source: Source;
  title: string;
  url: string;
  publishedAt: string;
  description?: string;
  content?: string;
  urlToImage: string | null;
};

export type HeadlinePage = {
  status: "ok";
  totalResults: number;
  articles: Article[];
};

export function imageOrPlaceholder(article: Article, fallback: string): string {
  return article.urlToImage ?? fallback;
}

export function listTitles(page: HeadlinePage): string[] {
  return page.articles.map((article) => article.title);
}

export type SearchCursor = [string, number];

export function cursorLabel(cursor: SearchCursor): string {
  const [term, page] = cursor;
  return `${term} (page ${page})`;
}

export const sample: Article = {
  source: { id: null, name: "Reuters" },
  title: "Markets open mixed",
  url: "https://example.com/markets",
  publishedAt: "2026-08-29T12:00:00Z",
  urlToImage: null,
};

type _checks = [
  Expect<Equal<Source, { id: string | null; name: string }>>,
  Expect<
    Equal<
      Article,
      {
        source: Source;
        title: string;
        url: string;
        publishedAt: string;
        description?: string;
        content?: string;
        urlToImage: string | null;
      }
    >
  >,
  Expect<Equal<SearchCursor, [string, number]>>,
];
