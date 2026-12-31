import { api } from "./api";
import { keepTokens, type Tokens } from "./session";

export async function signIn(email: string, password: string) {
  if (!keepTokens(await api<Tokens>("/auth/login", { json: { email, password } }))) {
    throw new Error("The server did not sign you in. Try again.");
  }
}

/** Creates the company and its admin. The backend gives no token here, so the admin is signed in after it. */
export async function registerCompany(form: { organisation_name: string; admin_name: string; email: string; password: string }) {
  if (!keepTokens(await api<Tokens>("/auth/register-org", { json: form }))) await signIn(form.email, form.password);
}
