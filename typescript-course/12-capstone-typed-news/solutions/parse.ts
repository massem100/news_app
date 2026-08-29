import type { Article, NewsPayload, Source } from "./types.ts";

function isSource(value: unknown): value is Source {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string" &&
    "id" in value &&
    (value.id === null || typeof value.id === "string")
  );
}

function isArticle(value: unknown): value is Article {
  return (
    typeof value === "object" &&
    value !== null &&
    "source" in value &&
    isSource(value.source) &&
    "title" in value &&
    typeof value.title === "string" &&
    "url" in value &&
    typeof value.url === "string" &&
    "publishedAt" in value &&
    typeof value.publishedAt === "string" &&
    "urlToImage" in value &&
    (value.urlToImage === null || typeof value.urlToImage === "string")
  );
}

export function parseNewsPayload(data: unknown): NewsPayload | null {
  if (typeof data !== "object" || data === null || !("status" in data)) {
    return null;
  }

  if (data.status === "error") {
    if (!("message" in data) || typeof data.message !== "string") {
      return null;
    }
    return { status: "error", message: data.message };
  }

  if (data.status === "ok") {
    if (
      !("articles" in data) ||
      !Array.isArray(data.articles) ||
      !data.articles.every(isArticle)
    ) {
      return null;
    }
    const totalResults =
      "totalResults" in data && typeof data.totalResults === "number"
        ? data.totalResults
        : data.articles.length;
    return { status: "ok", totalResults, articles: data.articles };
  }

  return null;
}
