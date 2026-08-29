import { parseNewsPayload } from "./parse.ts";
import type { Article, Result } from "./types.ts";

type FetchImpl = typeof fetch;

async function request(
  url: string,
  fetchImpl: FetchImpl,
): Promise<Result<Article[]>> {
  const response = await fetchImpl(url);
  if (!response.ok) {
    return { ok: false, error: `HTTP ${response.status}` };
  }
  const json: unknown = await response.json();
  const payload = parseNewsPayload(json);
  if (payload === null) {
    return { ok: false, error: "Bad payload" };
  }
  if (payload.status === "error") {
    return { ok: false, error: payload.message };
  }
  return { ok: true, data: payload.articles };
}

export async function getHeadlines(options: {
  country: string;
  fetchImpl: FetchImpl;
}): Promise<Result<Article[]>> {
  const url = `https://news.example/top-headlines?country=${encodeURIComponent(options.country)}`;
  return request(url, options.fetchImpl);
}

export async function searchNews(options: {
  term: string;
  language?: string;
  fetchImpl: FetchImpl;
}): Promise<Result<Article[]>> {
  const language = options.language ?? "en";
  const url = `https://news.example/everything?q=${encodeURIComponent(options.term)}&language=${language}`;
  return request(url, options.fetchImpl);
}

export function toCards(
  articles: Article[],
): Pick<Article, "title" | "url" | "urlToImage">[] {
  return articles.map(({ title, url, urlToImage }) => ({
    title,
    url,
    urlToImage,
  }));
}
