import { readNewsPayload } from "./guards.ts";
import { headlinePath, searchPath } from "./query.ts";
import type {
  Article,
  HeadlineQuery,
  Result,
  SearchQuery,
} from "./types.ts";

export type NewsClientOptions = {
  baseUrl: string;
  apiKey: string;
  fetchImpl?: typeof fetch;
};

export class NewsClient {
  private readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly fetchImpl: typeof fetch;

  constructor(options: NewsClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/$/, "");
    this.apiKey = options.apiKey;
    this.fetchImpl = options.fetchImpl ?? fetch;
  }

  headlines(query: HeadlineQuery): Promise<Result<Article[]>> {
    return this.request(headlinePath(query));
  }

  search(query: SearchQuery): Promise<Result<Article[]>> {
    return this.request(searchPath(query));
  }

  private async request(path: string): Promise<Result<Article[]>> {
    const url = `${this.baseUrl}${path}`;
    const separator = path.includes("?") ? "&" : "?";
    const response = await this.fetchImpl(`${url}${separator}apiKey=${this.apiKey}`);

    if (!response.ok) {
      return { ok: false, error: `HTTP ${response.status}` };
    }

    const json: unknown = await response.json();
    const payload = readNewsPayload(json);
    if (payload === null) {
      return { ok: false, error: "Response did not match NewsPayload" };
    }
    if (payload.status === "error") {
      return { ok: false, error: payload.message };
    }
    return { ok: true, data: payload.articles };
  }
}
