import type { Equal, Expect } from "../lib/type-tests.ts";

export type Category = "entertainment" | "sports" | "gaming" | "science";

export function categoryLabel(category: Category): string {
  switch (category) {
    case "entertainment":
      return "Entertainment";
    case "sports":
      return "Sports";
    case "gaming":
      return "Gaming";
    case "science":
      return "Science";
    default: {
      const missed: never = category;
      return missed;
    }
  }
}

export type NewsSuccess = {
  status: "ok";
  articles: { title: string }[];
};

export type NewsFailure = {
  status: "error";
  message: string;
};

export type NewsResult = NewsSuccess | NewsFailure;

export function titlesOrEmpty(result: NewsResult): string[] {
  if (result.status === "ok") {
    return result.articles.map((article) => article.title);
  }
  return [];
}

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.length > 0;
}

export function headlineFromUnknown(value: unknown): string {
  if (isNonEmptyString(value)) {
    return value;
  }
  return "Untitled";
}

export function idToParam(id: string | number | null): string {
  if (id === null) {
    return "";
  }
  if (typeof id === "number") {
    return String(id);
  }
  return id;
}

type _checks = [
  Expect<Equal<NewsResult, NewsSuccess | NewsFailure>>,
  Expect<Equal<ReturnType<typeof titlesOrEmpty>, string[]>>,
  Expect<Equal<ReturnType<typeof idToParam>, string>>,
];
