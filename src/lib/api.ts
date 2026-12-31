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

/** One call to the backend, with the token of the signed-in user. Throws an ApiError. */
export async function api<T>(path: string, { method, json, form }: Options = {}): Promise<T> {
  const token = localStorage.getItem("access_token");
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

export const errorText = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong.");

/** Customer photos come as a path on the backend or as a full address. */
export function mediaUrl(path?: string | null) {
  if (!path) return null;
  if (/^https?:\/\//.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${HOST}${clean.startsWith("/media/") ? "" : "/media"}${clean}`;
}
