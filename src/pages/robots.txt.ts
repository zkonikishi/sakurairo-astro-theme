import { theme } from "../site.config";
import { withBase } from "../utils/urls";

export function GET() {
  const siteUrl = theme.seo.siteUrl.replace(/\/$/, "");
  return new Response(`User-agent: *\nAllow: ${withBase("/")}\nSitemap: ${siteUrl}${withBase("/sitemap.xml")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
