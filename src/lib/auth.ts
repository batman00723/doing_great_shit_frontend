import { api } from "./api";

type Tokens = { access_token?: string; refresh_token?: string };

function keep(tokens: Tokens) {
  if (!tokens.access_token) return false;
  localStorage.setItem("access_token", tokens.access_token);
  if (tokens.refresh_token) localStorage.setItem("refresh_token", tokens.refresh_token);
  return true;
}

export async function signIn(email: string, password: string) {
  if (!keep(await api<Tokens>("/auth/login", { json: { email, password } }))) {
    throw new Error("The server did not sign you in. Try again.");
  }
}

/** Creates the company and its admin. The backend gives no token here, so the admin is signed in after it. */
export async function registerCompany(form: { organisation_name: string; admin_name: string; email: string; password: string }) {
  if (!keep(await api<Tokens>("/auth/register-org", { json: form }))) await signIn(form.email, form.password);
}
