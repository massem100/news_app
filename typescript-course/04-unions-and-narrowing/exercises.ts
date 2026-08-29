import type { Equal, Expect } from "../lib/type-tests.ts";

export type Category = "entertainment" | "sports" | "gaming" | "science";

// 1. Return a human label. Use a switch and a `never` default so a new
//    Category member becomes a compile error.
export function categoryLabel(category: Category): string {
  throw new Error("not implemented");
}

// 2. Discriminated union for a fetch result.
export type NewsSuccess = {
  status: "ok";
  articles: { title: string }[];
};

export type NewsFailure = {
  status: "error";
  message: string;
};

export type NewsResult = NewsSuccess | NewsFailure;

// Return titles on success. Return [] on failure. Do not use `as`.
export function titlesOrEmpty(result: NewsResult): string[] {
  throw new Error("not implemented");
}

// 3. Type predicate: true when value is a non-empty string.
export function isNonEmptyString(value: unknown): value is string {
  throw new Error("not implemented");
}

export function headlineFromUnknown(value: unknown): string {
  if (isNonEmptyString(value)) {
    return value;
  }
  return "Untitled";
}

// 4. Narrow string | number | null
export function idToParam(id: string | number | null): string {
  // null → ""; number → String(id); string → id
  throw new Error("not implemented");
}

type _checks = [
  Expect<Equal<NewsResult, NewsSuccess | NewsFailure>>,
  Expect<Equal<ReturnType<typeof titlesOrEmpty>, string[]>>,
  Expect<Equal<ReturnType<typeof idToParam>, string>>,
];
