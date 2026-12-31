import { accessToken, clearTokens, keepTokens, refreshToken, type Tokens } from "./session";

export const API = "https://doing-great-shit.onrender.com/api_v1";
const HOST = "https://doing-great-shit.onrender.com";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

/** The backend words its errors in several shapes; this finds the readable part. */
function messageOf(data: unknown): string | null {
  if (typeof data === "string") return data || null;
  if (!data || typeof data !== "object") return null;
  const { detail, message } = data as { detail?: unknown; message?: unknown };
  if (Array.isArray(detail)) {
    return detail.map((d: { msg?: string }) => d?.msg).filter(Boolean).join(", ") || null;
  }
  return messageOf(detail) ?? messageOf(message);
}

type Options = { method?: "GET" | "POST"; json?: unknown; form?: FormData };

async function call<T>(path: string, { method, json, form }: Options, token: string | null): Promise<T> {
  let res: Response;
  let data: unknown = null;
  try {
    res = await fetch(`${API}${path}`, {
      method: method ?? (json !== undefined || form ? "POST" : "GET"),
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(json !== undefined ? { "Content-Type": "application/json" } : {}),
      },
      body: form ?? (json !== undefined ? JSON.stringify(json) : undefined),
    });
  } catch {
    throw new ApiError("The server could not be reached. Check your connection and try again.", 0);
  }
  try {
    data = await res.json();
  } catch {
    // An answer without JSON is described by its status below.
  }
  if (!res.ok) throw new ApiError(messageOf(data) ?? `The server answered with an error (${res.status}).`, res.status);
  return data as T;
}

let renewing: Promise<void> | null = null;

/** Gets a new access token. Calls that fail at the same moment share one request. */
function renew() {
  renewing ??= call<Tokens>("/auth/refresh", { json: { refresh_token: refreshToken() } }, null)
    .then((tokens) => {
      if (!keepTokens(tokens)) throw new ApiError("Your session has ended. Sign in again.", 401);
    })
    .finally(() => {
      renewing = null;
    });
  return renewing;
}

const isExpired = (e: unknown) => e instanceof ApiError && e.status === 401;

/**
 * One call to the backend, with the token of the signed-in user. Throws an ApiError.
 * An access token lasts 30 minutes: when it has run out, it is renewed and the call is sent again.
 * Only a refusal ends the session; a server that is down or a lost connection does not.
 */
export async function api<T>(path: string, options: Options = {}): Promise<T> {
  const token = accessToken();
  try {
    return await call<T>(path, options, token);
  } catch (e) {
    // Without a token a 401 means a wrong password, not an old session.
    if (!isExpired(e) || !token || path === "/auth/login") throw e;
  }
  try {
    // Another call or another tab may have renewed it already.
    if (accessToken() === token) {
      if (!refreshToken()) throw new ApiError("Your session has ended. Sign in again.", 401);
      await renew();
    }
    return await call<T>(path, options, accessToken());
  } catch (e) {
    if (isExpired(e)) {
      clearTokens();
      window.location.assign("/login");
    }
    throw e;
  }
}

export const errorText = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong.");

/** Customer photos come as a path on the backend or as a full address. */
export function mediaUrl(path?: string | null) {
  if (!path) return null;
  if (/^https?:\/\//.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${HOST}${clean.startsWith("/media/") ? "" : "/media"}${clean}`;
}
