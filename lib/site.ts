export function siteOrigin() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") return undefined;
    return url;
  } catch {
    return undefined;
  }
}

/** Canonical absolute URL when NEXT_PUBLIC_SITE_URL is set (sitemap, robots, checks). */
export function absoluteSiteUrl(pathname: string): string | undefined {
  const origin = siteOrigin();
  if (!origin) return undefined;
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return new URL(path, origin).href;
}

export function googleSiteVerification(): string | undefined {
  const token = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  return token || undefined;
}
