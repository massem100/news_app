// Hover the type names in this file. That is the exercise.

export const categories = ["entertainment", "sports", "gaming"] as const;
export type Category = (typeof categories)[number];

export const labels = {
  entertainment: "Entertainment",
  sports: "Sports",
  gaming: "Gaming",
} satisfies Record<Category, string>;

export type Article = {
  title: string;
  url: string;
  description?: string;
};

export type Optional<T> = {
  [K in keyof T]?: T[K];
};

export type ArticleDraft = Optional<Article>;

export type Unwrap<T> = T extends Promise<infer U> ? U : T;
export type ArticleFromPromise = Unwrap<Promise<Article>>;

export type Event =
  | { type: "search"; term: string }
  | { type: "select"; category: Category };

export type EventType = Event["type"];
