import type { Equal, Expect } from "../lib/type-tests.ts";

export type Article = { title: string; url: string };

export class NewsCache {
  private store = new Map<string, Article[]>();

  set(term: string, articles: Article[]): void {
    this.store.set(term, articles);
  }

  get(term: string): Article[] | undefined {
    return this.store.get(term);
  }

  has(term: string): boolean {
    return this.store.has(term);
  }

  get size(): number {
    return this.store.size;
  }
}

export interface HeadlineLoader {
  load(term: string): Article[] | undefined;
}

export class CachedLoader implements HeadlineLoader {
  constructor(private cache: NewsCache) {}

  load(term: string): Article[] | undefined {
    return this.cache.get(term);
  }
}

type _checks = [
  Expect<Equal<NewsCache["get"], (term: string) => Article[] | undefined>>,
];
