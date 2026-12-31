export type Tokens = { access_token?: string; refresh_token?: string };

export const accessToken = () => localStorage.getItem("access_token");
export const refreshToken = () => localStorage.getItem("refresh_token");

/** Keeps what the backend gave. A new refresh token replaces the old one, if there is one. */
export function keepTokens(tokens: Tokens) {
  if (!tokens.access_token) return false;
  localStorage.setItem("access_token", tokens.access_token);
  if (tokens.refresh_token) localStorage.setItem("refresh_token", tokens.refresh_token);
  return true;
}

export function clearTokens() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("first_name");
}

/** False when nobody is signed in or the refresh token has run out, so its owner has to sign in again. */
export function hasSession() {
  const token = refreshToken();
  if (!token || !accessToken()) return false;
  try {
    const { exp } = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return typeof exp !== "number" || exp * 1000 > Date.now();
  } catch {
    // Not readable here: the backend decides at the next call.
    return true;
  }
}

/** The first name, kept for the home page, which does not wait for the backend. */
export const keepName = (name: string) => localStorage.setItem("first_name", name);
