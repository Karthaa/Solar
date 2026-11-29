interface CloudflareEnv {
  DB: D1Database;
  MEDIA: R2Bucket;
  ASSETS: Fetcher;
  ACCESS_TEAM_DOMAIN: string;
  ACCESS_AUD: string;
  TURNSTILE_SECRET_KEY?: string;
  IP_HASH_SALT?: string;
  ADMIN_DEV_BYPASS?: string;
}
