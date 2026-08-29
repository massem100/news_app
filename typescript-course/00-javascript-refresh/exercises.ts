/**
 * Finish each function. Run:
 *   npm run run -- ./00-javascript-refresh/exercises.ts
 *
 * You may add TypeScript types, but you do not have to yet.
 */

export function pickHeadlines(
  titles: string[],
  limit: number = 3,
): string[] {
  // Return the first `limit` titles (do not mutate the original array).
  throw new Error("not implemented");
}

export function buildQuery(term: string, language: string = "en"): string {
  // Return: q=TERM&language=LANGUAGE with the term URI-encoded.
  // Example: buildQuery("black holes") === "q=black%20holes&language=en"
  throw new Error("not implemented");
}

export function summarizeArticle(article: {
  title: string;
  description?: string;
}): string {
  // If description exists and is non-empty, return "TITLE — DESCRIPTION".
  // Otherwise return just the title.
  throw new Error("not implemented");
}

export async function titlesFromResponse(
  body: string,
): Promise<string[]> {
  // body is JSON like: { "articles": [{ "title": "A" }, { "title": "B" }] }
  // Parse it and return the titles. Use async/await (even though parse is sync,
  // practice the syntax — later you will await fetch).
  throw new Error("not implemented");
}

async function main() {
  console.log(pickHeadlines(["A", "B", "C", "D"], 2));
  console.log(buildQuery("black holes"));
  console.log(summarizeArticle({ title: "Storm", description: "Coastal warning" }));
  console.log(summarizeArticle({ title: "Storm" }));
  console.log(await titlesFromResponse('{"articles":[{"title":"One"},{"title":"Two"}]}'));
}

main();
