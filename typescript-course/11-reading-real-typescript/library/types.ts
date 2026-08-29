export type Source = {
  id: string | null;
  name: string;
};

export type Article = {
  source: Source;
  title: string;
  url: string;
  publishedAt: string;
  description?: string;
  content?: string;
  urlToImage: string | null;
};

export type ArticleCard = Pick<Article, "title" | "url" | "urlToImage">;

export type NewsSuccess = {
  status: "ok";
  totalResults: number;
  articles: Article[];
};

export type NewsFailure = {
  status: "error";
  code?: string;
  message: string;
};

export type NewsPayload = NewsSuccess | NewsFailure;

export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export type HeadlineQuery = {
  country: string;
  category?: string;
};

export type SearchQuery = {
  term: string;
  language?: string;
};
