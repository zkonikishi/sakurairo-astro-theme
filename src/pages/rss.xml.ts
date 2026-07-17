import { getCollection } from "astro:content";
import { theme } from "../site.config";
import { withBase } from "../utils/urls";

const escapeXml = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export async function GET(context: { site?: URL }) {
  const site = context.site?.toString().replace(/\/$/, "") ?? "http://localhost:4321";
  const posts = (await getCollection("blog", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const items = posts
    .map((post) => {
      const link = `${site}${withBase(`/posts/${post.id.replace(/\.(md|mdx)$/, "")}/`)}`;
      const categories = [post.data.category, ...post.data.tags].map((value) => `<category>${escapeXml(value)}</category>`).join("");
      return `<item><title>${escapeXml(post.data.title)}</title><description>${escapeXml(post.data.description)}</description><pubDate>${post.data.date.toUTCString()}</pubDate><dc:creator>${escapeXml(post.data.author)}</dc:creator>${categories}<link>${link}</link><guid isPermaLink="true">${link}</guid></item>`;
    })
    .join("");

  const lastBuildDate = posts[0]?.data.modified ?? posts[0]?.data.date ?? new Date();
  const home = `${site}${withBase("/")}`;
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>${escapeXml(theme.title)}</title><description>${escapeXml(theme.description)}</description><link>${home}</link><atom:link href="${site}${withBase("/rss.xml")}" rel="self" type="application/rss+xml"/><language>${theme.language}</language><lastBuildDate>${lastBuildDate.toUTCString()}</lastBuildDate><generator>Astro</generator>${items}</channel></rss>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
