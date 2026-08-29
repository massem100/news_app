import type { Article } from "../06-generics-and-utilities/solutions.ts";
import { clip } from "../02-functions/solutions.ts";

export function summarize(article: Article): string {
  return clip(article.title, 40);
}
