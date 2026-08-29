# Applying this to the Vue news app

The parent folder is a Flask app that serves Vue 2 JavaScript (`app/static/js/app.js`). You do not need to rewrite Vue to get value from TypeScript. Do this in order.

## 1. Extract the domain types (do this first)

Create `app/static/js/news-types.ts` (or keep types in `typescript-course` and copy later) with `Article`, `NewsPayload`, and `Result<T>` from your capstone.

That already makes you faster: you can look at `articles: []` in `NewsList` and know what belongs in the array.

## 2. Type-check the existing JS without renaming

At the top of `app.js`:

```js
// @ts-check
```

Open the file in the editor. You will get loose errors (`self.articles` is untyped, `fetch` JSON is `any`). Fix the ones you understand. Ignore Vue’s `this` noise until you are ready.

## 3. Move fetch + search into a typed module

Your capstone `getHeadlines` / `searchNews` are the `created` and `searchNews` methods in `NewsList`, minus the DOM.

1. Put the typed module next to `app.js`.
2. Build it to JS (or use a bundler later).
3. Call it from the Vue method instead of inlining `fetch`.

Vue stays JS for a while. The hard part (network + data shape) is TypeScript.

## 4. When you want Vue + TypeScript

That is a **new** skill stack (Vue 3 + `script setup` or Vue 2 + `vue-class-component`). Do not start there.

A later project: recreate News Central in Vite + Vue 3 + TS using your capstone client. Keep Flask if you still want it as a static file server, or drop Flask and use Vite’s dev server.

## What not to do

- Do not add types by sprinkling `any` through `app.js`.
- Do not commit API keys. The current `app.js` hard-codes one; move it to an environment variable before you share the repo.
- Do not convert `vue.js` / `bootstrap.js`. Those are vendor files.
