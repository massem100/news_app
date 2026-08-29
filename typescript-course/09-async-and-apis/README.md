# 09 — Async and APIs

Your Vue app loads news with `fetch` and `.then()`. This module types that work. After it, you should be able to type a `Promise`, handle a failed HTTP response, and keep `JSON.parse` / `response.json()` from becoming `any`.

## `Promise<T>`

```ts
function loadTitles(): Promise<string[]> {
  return Promise.resolve(["A"]);
}

async function firstTitle(): Promise<string | undefined> {
  const titles = await loadTitles();
  return titles[0];
}
```

`async` functions always return a `Promise`. `await` unwraps `Promise<T>` to `T`.

Python analog: `Coroutine[Any, Any, list[str]]` / `async def` returning `list[str]`.

## `fetch` is loosely typed

```ts
const response = await fetch(url);
const data = await response.json(); // type: any
```

`any` here is a trap. The network is untrusted. Typical pattern:

```ts
async function getJson(url: string): Promise<unknown> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return (await response.json()) as unknown;
}
```

Then narrow `unknown` into your type (type guard, or a small validator). A cast (`as Article[]`) is a last resort — you are telling the compiler to trust you. Fine for a learning capstone; in production, validate.

`fetch` does **not** throw on 404 or 500. Check `response.ok`.

## Result types instead of throw

```ts
type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

async function load(): Promise<Result<string[]>> {
  try {
    const data = await getJson("/news");
    // narrow data...
    return { ok: true, data: [] };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return { ok: false, error: message };
  }
}
```

`catch (err)` is `unknown` in modern TS (`useUnknownInCatchVariables`, on under `strict`). Always narrow it.

## Abort and timeouts (recognize)

```ts
const controller = new AbortController();
fetch(url, { signal: controller.signal });
controller.abort();
```

You do not need to master this now. Know that `signal` exists.

## What your Vue app is missing

In `app.js`, both `created` and `searchNews` assume `data.articles` exists. NewsAPI returns `{ status: "error", code, message }` when the key is bad or the query fails. After this module you can model that as a discriminated union and stop assigning `undefined` to the list.

## What to do now

Implement a typed `readNewsPayload` and `fetchHeadlines` against a fake `fetch` (so you can run it offline).
