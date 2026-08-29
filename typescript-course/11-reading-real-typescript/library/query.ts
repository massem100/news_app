import type { HeadlineQuery, SearchQuery } from "./types.ts";

export function headlinePath(query: HeadlineQuery): string {
  const params = new URLSearchParams({ country: query.country });
  if (query.category) {
    params.set("category", query.category);
  }
  return `/top-headlines?${params.toString()}`;
}

export function searchPath(query: SearchQuery): string {
  const params = new URLSearchParams({
    q: query.term,
    language: query.language ?? "en",
  });
  return `/everything?${params.toString()}`;
}
