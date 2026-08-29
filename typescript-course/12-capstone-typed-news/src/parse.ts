import type { NewsPayload } from "./types.ts";

export function parseNewsPayload(_data: unknown): NewsPayload | null {
  throw new Error("not implemented — see parse.ts in this folder");
}
