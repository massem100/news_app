import type { Equal, Expect } from "../lib/type-tests.ts";

// 1. A news source. id is null for some outlets. name is always present.
export type Source = {
  // TODO
};

// 2. An article as NewsAPI returns it for your Vue app.
//    Required: source, title, url, publishedAt
//    Optional: description, content
//    urlToImage is string or null (the API sends null, not omitted)
export type Article = {
  // TODO
};

// 3. A page of results.
export type HeadlinePage = {
  status: "ok";
  totalResults: number;
  articles: Article[];
};

// 4. Implement. Use the types above. Do not mutate `articles`.
export function imageOrPlaceholder(article: Article, fallback: string): string {
  throw new Error("not implemented");
}

export function listTitles(page: HeadlinePage): string[] {
  throw new Error("not implemented");
}

// 5. A tuple: [searchTerm, pageNumber]
export type SearchCursor = unknown;

export function cursorLabel(cursor: SearchCursor): string {
  throw new Error("not implemented");
}

// Sample data — if Article is wrong, this object will error.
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
