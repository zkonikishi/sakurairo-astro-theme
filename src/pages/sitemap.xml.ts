import { getCollection } from "astro:content";
import { theme } from "../site.config";
import { withBase } from "../utils/urls";

const escapeXml = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const normalizePath = (path: string) => (path === "/" ? "/" : `${path.replace(/\/$/, "")}/`);

export async function GET() {
  const siteUrl = theme.seo.siteUrl.replace(/\/$/, "");
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  const pages = await getCollection("pages", ({ data }) => !data.draft);
  const shuoshuo = await getCollection("shuoshuo", ({ data }) => !data.draft);

  const staticPaths = [
    "/",
    "/blog",
    "/archive",
    "/categories",
    "/tags",
    "/links",
    "/exhibition",
    "/bangumi",
    "/bilibili-favorites",
    "/followed-videos",
    "/steam",
    "/search",
    "/shuoshuo",
    "/theme-options",
    "/migration-status",
  ];

  const dynamicPaths = [
    ...posts.map((post) => `/posts/${post.id.replace(/\.(md|mdx)$/, "")}`),
    ...pages.map((page) => `/pages/${page.id.replace(/\.(md|mdx)$/, "")}`),
    ...[...new Set(posts.map((post) => post.data.category))].map((category) => `/categories/${encodeURIComponent(category)}`),
    ...[...new Set([...posts.flatMap((post) => post.data.tags), ...shuoshuo.flatMap((note) => note.data.tags)])].map((tag) => `/tags/${encodeURIComponent(tag)}`),
    ...[...new Set(posts.map((post) => post.data.author))].map((author) => `/authors/${encodeURIComponent(author)}`),
  ];

  const datedEntries = new Map<string, Date | undefined>();
  for (const path of [...staticPaths, ...dynamicPaths]) datedEntries.set(normalizePath(path), undefined);
  for (const post of posts) datedEntries.set(normalizePath(`/posts/${post.id.replace(/\.(md|mdx)$/, "")}`), post.data.date);
  for (const page of pages) datedEntries.set(normalizePath(`/pages/${page.id.replace(/\.(md|mdx)$/, "")}`), page.data.date);
  if (shuoshuo.length > 0) {
    datedEntries.set(
      "/shuoshuo/",
      shuoshuo.reduce((latest, item) => (item.data.date > latest ? item.data.date : latest), shuoshuo[0].data.date),
    );
  }

  const urls = [...datedEntries]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, date]) => {
      const loc = `${siteUrl}${withBase(path)}`;
      const lastmod = date ? `<lastmod>${date.toISOString()}</lastmod>` : "";
      return `<url><loc>${escapeXml(loc)}</loc>${lastmod}</url>`;
    })
    .join("");

  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
