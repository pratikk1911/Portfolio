// Set NEXT_PUBLIC_SITE_URL to the final domain. On Vercel the production domain is picked up automatically.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");
