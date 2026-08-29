export function pickHeadlines(
  titles: string[],
  limit: number = 3,
): string[] {
  return titles.slice(0, limit);
}

export function buildQuery(term: string, language: string = "en"): string {
  return `q=${encodeURIComponent(term)}&language=${language}`;
}

export function summarizeArticle(article: {
  title: string;
  description?: string;
}): string {
  if (article.description) {
    return `${article.title} — ${article.description}`;
  }
  return article.title;
}

export async function titlesFromResponse(body: string): Promise<string[]> {
  const data = JSON.parse(body) as { articles: { title: string }[] };
  return data.articles.map((article) => article.title);
}
