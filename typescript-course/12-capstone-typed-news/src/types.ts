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

export type NewsPayload =
  | { status: "ok"; totalResults: number; articles: Article[] }
  | { status: "error"; code?: string; message: string };

export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };
