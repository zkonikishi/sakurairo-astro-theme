import { theme } from "../site.config";

export function GET() {
  const siteUrl = theme.seo.siteUrl.replace(/\/$/, "");
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
