import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
if (!fs.existsSync(dist)) throw new Error("dist is missing; run the build first");

const walk = (directory) => fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
  const absolute = path.join(directory, entry.name);
  return entry.isDirectory() ? walk(absolute) : [absolute];
});

const files = walk(dist);
const htmlFiles = files.filter((file) => file.endsWith(".html"));
const badEncoding = ["�", "鏂", "鈥", "涓", "闃", "璇", "缁"];
const errors = [];
const configuredBase = (process.env.PUBLIC_BASE_PATH || "/").replace(/\/$/, "") || "";

const existsForUrl = (pathname) => {
  const localPath = configuredBase && pathname.startsWith(`${configuredBase}/`)
    ? pathname.slice(configuredBase.length)
    : pathname;
  const decoded = decodeURIComponent(localPath).replace(/^\/+/, "");
  const direct = path.join(dist, decoded);
  return fs.existsSync(direct) || fs.existsSync(path.join(direct, "index.html")) || (decoded === "" && fs.existsSync(path.join(dist, "index.html")));
};

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  for (const marker of badEncoding) if (html.includes(marker)) errors.push(`${path.relative(dist, file)} contains suspicious encoding marker ${marker}`);
  const route = `/${path.relative(dist, file).replaceAll("\\", "/").replace(/index\.html$/, "")}`;
  for (const match of html.matchAll(/(?:href|src)=["']([^"']+)["']/g)) {
    const value = match[1];
    if (value.includes("${") || /^(?:https?:|mailto:|tel:|data:|javascript:|#)/.test(value)) continue;
    if (configuredBase && value.startsWith("/") && !value.startsWith(`${configuredBase}/`)) {
      errors.push(`${path.relative(dist, file)} bypasses configured base path -> ${value}`);
      continue;
    }
    const target = new URL(value, `https://example.com${route}`).pathname;
    if (!existsForUrl(target)) errors.push(`${path.relative(dist, file)} -> ${value}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Validated ${htmlFiles.length} HTML files and their internal links/assets.`);
