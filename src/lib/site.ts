const resolveSiteUrl = () => {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicitUrl) return explicitUrl;

  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelUrl) return `https://${vercelUrl}`;

  return "http://localhost:3000";
};

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Openhour";
export const SITE_DESCRIPTION =
  "Online booking, payments, reminders and an AI-built website for small service businesses. Concept project.";
