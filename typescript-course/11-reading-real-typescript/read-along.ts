import { NewsClient } from "./library/client.ts";
import { bySource, toCards, withImages } from "./library/filter.ts";
import type { Article, Result } from "./library/types.ts";

/**
 * Answer in comments as you read. Then run:
 *   npm run run -- ./11-reading-real-typescript/read-along.ts
 *
 * Q1. In types.ts, why is urlToImage `string | null` instead of `string | undefined`?
 * A1.
 *
 * Q2. What does Pick<Article, "title" | "url" | "urlToImage"> throw away?
 * A2.
 *
 * Q3. Why does isArticle return `value is Article` instead of `boolean`?
 * A3.
 *
 * Q4. NewsClient.fetchImpl defaults to global fetch. Why inject it?
 * A4.
 *
 * Q5. In client.ts, after `if (payload.status === "error")`, why is
 *     `payload.articles` an error if you try to use it?
 * A5.
 *
 * Q6. filter.ts takes `readonly Article[]`. Can you still .push on that parameter?
 * A6.
 */

const sample: Article[] = [
  {
    source: { id: "reuters", name: "Reuters" },
    title: "Markets open mixed",
    url: "https://example.com/markets",
    publishedAt: "2026-08-29T12:00:00Z",
    urlToImage: "https://example.com/img.jpg",
  },
  {
    source: { id: null, name: "Local Paper" },
    title: "City council votes",
    url: "https://example.com/council",
    publishedAt: "2026-08-29T13:00:00Z",
    urlToImage: null,
  },
];

const fakeFetch: typeof fetch = async () =>
  new Response(
    JSON.stringify({
      status: "ok",
      totalResults: 1,
      articles: [sample[0]],
    }),
    { status: 200 },
  );

async function demo(): Promise<Result<Article[]>> {
  const client = new NewsClient({
    baseUrl: "https://news.example",
    apiKey: "demo",
    fetchImpl: fakeFetch,
  });
  return client.headlines({ country: "us" });
}

const result = await demo();
if (result.ok) {
  console.log("cards", toCards(result.data));
  console.log("with images", withImages(result.data).length);
  console.log("reuters", bySource(sample, "reuters").length);
} else {
  console.log("error", result.error);
}
