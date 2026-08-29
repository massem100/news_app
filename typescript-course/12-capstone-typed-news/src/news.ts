import type { Article, Result } from "./types.ts";

export async function getHeadlines(_options: {
  country: string;
  fetchImpl: typeof fetch;
}): Promise<Result<Article[]>> {
  throw new Error("not implemented — see news.ts in this folder");
}

export async function searchNews(_options: {
  term: string;
  language?: string;
  fetchImpl: typeof fetch;
}): Promise<Result<Article[]>> {
  throw new Error("not implemented — see news.ts in this folder");
}

export function toCards(
  _articles: Article[],
): Pick<Article, "title" | "url" | "urlToImage">[] {
  throw new Error("not implemented — see news.ts in this folder");
}
