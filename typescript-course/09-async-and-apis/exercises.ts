import type { Equal, Expect } from "../lib/type-tests.ts";

export type Article = { title: string; url: string };

export type NewsPayload =
  | { status: "ok"; articles: Article[] }
  | { status: "error"; message: string };

export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

// 1. Narrow unknown JSON into NewsPayload. If it does not match, return null.
export function readNewsPayload(data: unknown): NewsPayload | null {
  throw new Error("not implemented");
}

// 2. fakeFetch(url) is injected so this file runs without a network.
//    - if response.ok is false → { ok: false, error: `HTTP ${status}` }
//    - parse JSON as unknown, then readNewsPayload
//    - if payload is null → { ok: false, error: "Bad payload" }
//    - if payload.status === "error" → { ok: false, error: payload.message }
//    - else → { ok: true, data: payload.articles }
export async function fetchHeadlines(
  url: string,
  fakeFetch: typeof fetch,
): Promise<Result<Article[]>> {
  throw new Error("not implemented");
}

// --- offline demo ---
const fakeFetch: typeof fetch = async (input) => {
  const url = String(input);
  if (url.includes("fail-http")) {
    return new Response("nope", { status: 500 });
  }
  if (url.includes("fail-shape")) {
    return new Response(JSON.stringify({ unexpected: true }), { status: 200 });
  }
  if (url.includes("fail-api")) {
    return new Response(
      JSON.stringify({ status: "error", message: "rate limited" }),
      { status: 200 },
    );
  }
  return new Response(
    JSON.stringify({
      status: "ok",
      articles: [{ title: "Hello", url: "https://example.com" }],
    }),
    { status: 200 },
  );
};

async function main() {
  console.log(await fetchHeadlines("https://example.com/ok", fakeFetch));
  console.log(await fetchHeadlines("https://example.com/fail-http", fakeFetch));
  console.log(await fetchHeadlines("https://example.com/fail-api", fakeFetch));
}

main();

type _checks = [
  Expect<Equal<ReturnType<typeof readNewsPayload>, NewsPayload | null>>,
];
