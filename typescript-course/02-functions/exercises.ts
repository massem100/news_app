import type { Equal, Expect } from "../lib/type-tests.ts";

// 1. Type the parameters and return.
export function clip(text, max) {
  return text.length <= max ? text : text.slice(0, max) + "…";
}

// 2. `language` is optional. If omitted, use "en".
export function newsUrl(term, language) {
  const lang = language ?? "en";
  return `https://news.example/${lang}?q=${encodeURIComponent(term)}`;
}

// 3. Write a function type for something that turns an article title
//    into a display string. Then implement `asHeadline` with that type.
export type TitleFormatter = unknown;

export const asHeadline = (title) => title.trim().toUpperCase();

// 4. `transform` takes titles and a formatter and returns the mapped titles.
export function transform(titles, formatter) {
  return titles.map(formatter);
}

// 5. This helper should be typed as returning `never`.
export function missingApiKey() {
  throw new Error("Set NEWS_API_KEY");
}

type _checks = [
  Expect<Equal<Parameters<typeof clip>, [string, number]>>,
  Expect<Equal<ReturnType<typeof clip>, string>>,
  Expect<Equal<Parameters<typeof newsUrl>, [string, string?]>>,
  Expect<Equal<TitleFormatter, (title: string) => string>>,
  Expect<Equal<ReturnType<typeof transform>, string[]>>,
  Expect<Equal<ReturnType<typeof missingApiKey>, never>>,
];
