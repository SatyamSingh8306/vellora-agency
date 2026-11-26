// Site-wide values that are safe to ship in the browser bundle.
// Secrets (e.g. RESEND_API_KEY) stay in environment variables.
export const Config = {
  siteUrl: "https://www.velloraagency.online",
} as const;
