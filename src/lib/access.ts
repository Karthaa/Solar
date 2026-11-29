import { createRemoteJWKSet, jwtVerify } from "jose";

let jwks: ReturnType<typeof createRemoteJWKSet> | null = null;
let jwksTeam = "";

/**
 * Verifies the Cloudflare Access JWT that Access adds to every request it lets through.
 * Access must protect /admin* and /api/admin* (configure in Zero Trust > Access > Applications).
 * The Worker checks the token as a second layer so the admin stays closed even if Access is misconfigured.
 */
export async function verifyAdmin(headers: Headers, env: CloudflareEnv): Promise<{ ok: true; email: string } | { ok: false; reason: string }> {
  if (env.ADMIN_DEV_BYPASS === "true" && process.env.NODE_ENV !== "production") return { ok: true, email: "local-dev" };
  const team = env.ACCESS_TEAM_DOMAIN?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const aud = env.ACCESS_AUD;
  if (!team || !aud) return { ok: false, reason: "Cloudflare Access is not configured for this site yet." };
  const token = headers.get("cf-access-jwt-assertion");
  if (!token) return { ok: false, reason: "Sign in through Cloudflare Access to view this page." };
  try {
    if (!jwks || jwksTeam !== team) {
      jwks = createRemoteJWKSet(new URL(`https://${team}/cdn-cgi/access/certs`));
      jwksTeam = team;
    }
    const { payload } = await jwtVerify(token, jwks, { issuer: `https://${team}`, audience: aud });
    return { ok: true, email: String(payload.email ?? "admin") };
  } catch {
    return { ok: false, reason: "Your sign-in could not be verified. Please sign in again." };
  }
}
