const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const withBase = (url: string) => {
  if (!url.startsWith("/") || url.startsWith("//")) return url;
  return `${base}${url}` || "/";
};
