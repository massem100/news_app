import type { Article, ArticleCard } from "./types.ts";

export function toCards(articles: readonly Article[]): ArticleCard[] {
  return articles.map(({ title, url, urlToImage }) => ({
    title,
    url,
    urlToImage,
  }));
}

export function withImages(articles: readonly Article[]): Article[] {
  return articles.filter((article) => article.urlToImage !== null);
}

export function bySource(
  articles: readonly Article[],
  sourceName: string,
): Article[] {
  const needle = sourceName.toLowerCase();
  return articles.filter((article) =>
    article.source.name.toLowerCase().includes(needle),
  );
}
