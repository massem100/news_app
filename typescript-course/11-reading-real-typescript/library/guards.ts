import type { Article, NewsPayload, Source } from "./types.ts";

function isSource(value: unknown): value is Source {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const idOk =
    !("id" in value) || value.id === null || typeof value.id === "string";
  return idOk && "name" in value && typeof value.name === "string";
}

export function isArticle(value: unknown): value is Article {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  return (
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

export function readNewsPayload(data: unknown): NewsPayload | null {
  if (typeof data !== "object" || data === null || !("status" in data)) {
    return null;
  }

  if (data.status === "error") {
    if (!("message" in data) || typeof data.message !== "string") {
      return null;
    }
    const code =
      "code" in data && typeof data.code === "string" ? data.code : undefined;
    return { status: "error", message: data.message, code };
  }

  if (data.status === "ok") {
    if (
      !("articles" in data) ||
      !Array.isArray(data.articles) ||
      !("totalResults" in data) ||
      typeof data.totalResults !== "number"
    ) {
      return null;
    }
    if (!data.articles.every(isArticle)) {
      return null;
    }
    return {
      status: "ok",
      totalResults: data.totalResults,
      articles: data.articles,
    };
  }

  return null;
}
