import type { Equal, Expect } from "../lib/type-tests.ts";

export type Article = { title: string; url: string };

export type NewsPayload =
  | { status: "ok"; articles: Article[] }
  | { status: "error"; message: string };

export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function isArticle(value: unknown): value is Article {
  return (
    typeof value === "object" &&
    value !== null &&
    "title" in value &&
    "url" in value &&
    typeof value.title === "string" &&
    typeof value.url === "string"
  );
}

export function readNewsPayload(data: unknown): NewsPayload | null {
  if (typeof data !== "object" || data === null || !("status" in data)) {
    return null;
  }

  if (data.status === "error" && "message" in data && typeof data.message === "string") {
    return { status: "error", message: data.message };
  }

  if (data.status === "ok" && "articles" in data && Array.isArray(data.articles)) {
    if (!data.articles.every(isArticle)) {
      return null;
    }
    return { status: "ok", articles: data.articles };
  }

  return null;
}

export async function fetchHeadlines(
  url: string,
  fakeFetch: typeof fetch,
): Promise<Result<Article[]>> {
  const response = await fakeFetch(url);
  if (!response.ok) {
    return { ok: false, error: `HTTP ${response.status}` };
  }

  const json: unknown = await response.json();
  const payload = readNewsPayload(json);
  if (payload === null) {
    return { ok: false, error: "Bad payload" };
  }
  if (payload.status === "error") {
    return { ok: false, error: payload.message };
  }
  return { ok: true, data: payload.articles };
}

type _checks = [
  Expect<Equal<ReturnType<typeof readNewsPayload>, NewsPayload | null>>,
];
