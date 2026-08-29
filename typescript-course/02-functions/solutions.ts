import type { Equal, Expect } from "../lib/type-tests.ts";

export function clip(text: string, max: number): string {
  return text.length <= max ? text : text.slice(0, max) + "…";
}

export function newsUrl(term: string, language?: string): string {
  const lang = language ?? "en";
  return `https://news.example/${lang}?q=${encodeURIComponent(term)}`;
}

export type TitleFormatter = (title: string) => string;

export const asHeadline: TitleFormatter = (title) => title.trim().toUpperCase();

export function transform(
  titles: string[],
  formatter: TitleFormatter,
): string[] {
  return titles.map(formatter);
}

export function missingApiKey(): never {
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
