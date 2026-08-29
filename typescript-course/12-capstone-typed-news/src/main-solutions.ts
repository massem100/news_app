/**
 * Same demo as main.ts, wired to the official answers.
 * Run after you have attempted the capstone:
 *   npm run run -- ./12-capstone-typed-news/src/main-solutions.ts
 */
import { getHeadlines, searchNews, toCards } from "../solutions/news.ts";

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status });
}

const fixtures = {
  headlines: jsonResponse({
    status: "ok",
    totalResults: 2,
    articles: [
      {
        source: { id: null, name: "Reuters" },
        title: "Markets open mixed",
        url: "https://example.com/markets",
        publishedAt: "2026-08-29T12:00:00Z",
        urlToImage: "https://example.com/a.jpg",
      },
      {
        source: { id: "bbc-news", name: "BBC News" },
        title: "Storm warning issued",
        url: "https://example.com/storm",
        publishedAt: "2026-08-29T13:00:00Z",
        urlToImage: null,
      },
    ],
  }),
  search: jsonResponse({
    status: "ok",
    totalResults: 1,
    articles: [
      {
        source: { id: null, name: "Local" },
        title: "Black holes explained",
        url: "https://example.com/space",
        publishedAt: "2026-08-29T14:00:00Z",
        urlToImage: null,
      },
    ],
  }),
  apiError: jsonResponse({
    status: "error",
    code: "rateLimited",
    message: "Too many requests",
  }),
  garbage: jsonResponse({ nope: true }),
};

const fakeFetch: typeof fetch = async (input) => {
  const url = String(input);
  if (url.includes("everything")) {
    return fixtures.search;
  }
  if (url.includes("error")) {
    return fixtures.apiError;
  }
  if (url.includes("garbage")) {
    return fixtures.garbage;
  }
  return fixtures.headlines;
};

const headlines = await getHeadlines({ country: "us", fetchImpl: fakeFetch });
if (headlines.ok) {
  console.log("headlines", toCards(headlines.data));
} else {
  console.log("headlines failed", headlines.error);
}

const found = await searchNews({
  term: "black holes",
  fetchImpl: fakeFetch,
});
if (found.ok) {
  console.log("search", found.data.map((article) => article.title));
} else {
  console.log("search failed", found.error);
}

const failed = await getHeadlines({
  country: "error",
  fetchImpl: async () => fixtures.apiError,
});
console.log("api error", failed);

const bad = await getHeadlines({
  country: "garbage",
  fetchImpl: async () => fixtures.garbage,
});
console.log("bad payload", bad);
