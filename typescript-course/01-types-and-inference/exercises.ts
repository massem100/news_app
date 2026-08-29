import type { Equal, Expect } from "../lib/type-tests.ts";

// 1. Give these explicit types. Do not use any.

export const siteName = "News Central";
export const resultsPerPage = 20;
export let isLive = Math.random() > 0.5;

// 2. This array starts empty. Make it a string array so .push works and
//    stays a string[].
export const selectedCategories = [];
selectedCategories.push("sports");

// 3. Replace unknown with the correct type for a URL that might be missing.
export type ImageUrl = unknown;

// 4. Type this parameter and return. If someone passes a number, it should fail.
export function labelCount(count) {
  return `${count} stories`;
}

// 5. JSON.parse returns any. Capture the result as unknown, then
//    return the string title only after you have checked it is an object
//    with a string title. If not, return null.
export function titleFromUnknown(raw: string): string | null {
  const parsed = JSON.parse(raw);
  throw new Error("not implemented");
}

// ---------------------------------------------------------------------------
// Checks — these should go from red to clean as you finish.
// ---------------------------------------------------------------------------

type _checks = [
  Expect<Equal<typeof siteName, string>>,
  Expect<Equal<typeof resultsPerPage, number>>,
  Expect<Equal<typeof isLive, boolean>>,
  Expect<Equal<typeof selectedCategories, string[]>>,
  Expect<Equal<ImageUrl, string | null>>,
  Expect<Equal<ReturnType<typeof labelCount>, string>>,
];
