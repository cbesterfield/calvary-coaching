import { WorkOS } from "@workos-inc/node";

if (!process.env.WORKOS_API_KEY) {
  console.warn("WORKOS_API_KEY is not set. Auth will not work.");
}

export const workos = new WorkOS(process.env.WORKOS_API_KEY ?? "");

export const WORKOS_CLIENT_ID = process.env.WORKOS_CLIENT_ID ?? "";
export const WORKOS_REDIRECT_URI =
  process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI ??
  "http://localhost:3000/api/auth/callback";
