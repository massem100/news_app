import type { Equal, Expect } from "../lib/type-tests.ts";

export type Article = { title: string; url: string };

// 1. Cache articles by search term.
//    - constructor takes nothing
//    - set(term, articles) stores them
//    - get(term) returns Article[] | undefined
//    - has(term) returns boolean
//    - size is a readonly getter for the number of keys
export class NewsCache {
  // TODO
}

// 2. A loader interface and a class that implements it using a cache.
export interface HeadlineLoader {
  load(term: string): Article[] | undefined;
}

export class CachedLoader implements HeadlineLoader {
  constructor(private cache: NewsCache) {}

  load(term: string): Article[] | undefined {
    throw new Error("not implemented");
  }
}

type _checks = [
  Expect<Equal<NewsCache["get"], (term: string) => Article[] | undefined>>,
];
