// 1. Import only the type (import type) Article from the path below,
//    and import the function `clip` as a value.
//    File: ../02-functions/solutions.ts  (clip)
//    You will also need an Article type — define a local one or import
//    from ../06-generics-and-utilities/solutions.ts
//
// 2. Write `summarize(article)` that returns clip(article.title, 40).

export function summarize(article: never): string {
  throw new Error("not implemented");
}
