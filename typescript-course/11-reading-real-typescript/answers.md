# Read-along answers (look after you try)

1. NewsAPI sends `urlToImage: null` when there is no image. That is present-but-empty, not a missing key. `undefined` would mean the property was omitted.
2. `source`, `publishedAt`, `description`, `content` — anything the card UI does not show.
3. A type predicate (`value is Article`) narrows the value at the call site when the function returns true. A plain `boolean` does not.
4. Tests and this read-along can pass a fake `fetch` and stay offline. Also: browsers vs Node, or adding headers later.
5. Narrowing on a discriminated union. After `status === "error"` the remaining type is `NewsFailure`, which has `message`, not `articles`.
6. No. `readonly` prevents mutating the array through that name. You can still return a new filtered array, which is what the helpers do.
