import type { Equal, Expect } from "../lib/type-tests.ts";

export const siteName: string = "News Central";
export const resultsPerPage: number = 20;
export let isLive: boolean = Math.random() > 0.5;

export const selectedCategories: string[] = [];
selectedCategories.push("sports");

export type ImageUrl = string | null;

export function labelCount(count: number): string {
  return `${count} stories`;
}

export function titleFromUnknown(raw: string): string | null {
  const parsed: unknown = JSON.parse(raw);
  if (
    typeof parsed === "object" &&
    parsed !== null &&
    "title" in parsed &&
    typeof parsed.title === "string"
  ) {
    return parsed.title;
  }
  return null;
}

type _checks = [
  Expect<Equal<typeof siteName, string>>,
  Expect<Equal<typeof resultsPerPage, number>>,
  Expect<Equal<typeof isLive, boolean>>,
  Expect<Equal<typeof selectedCategories, string[]>>,
  Expect<Equal<ImageUrl, string | null>>,
  Expect<Equal<ReturnType<typeof labelCount>, string>>,
];
