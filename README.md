# Sakurairo Astro Theme

An Astro migration of the Sakurairo WordPress theme.

Repository: [github.com/zkonikishi/sakurairo-astro-theme](https://github.com/zkonikishi/sakurairo-astro-theme)

Live demo: [zkonikishi.github.io/sakurairo-astro-theme](https://zkonikishi.github.io/sakurairo-astro-theme/)

> Version 1.0 is a reusable Astro example theme, not a personal production website. It credits and follows the GPL-2.0 license of the upstream [Sakurairo](https://github.com/mirai-mamori/Sakurairo) project.

This project keeps the recognizable Sakurairo structure while moving the site to static-first Astro pages:

- Full-screen cover with avatar, typed signature, configurable social icons, waves and down-scroll cue.
- Home component slots for notice, exhibition cards and post list.
- Blog posts from `src/content/blog`.
- Short notes from `src/content/shuoshuo`.
- Markdown pages from `src/content/pages`.
- Archive, category, tag, author, links, exhibition, search, Bangumi and Steam routes.
- Theme option reference page at `/theme-options`.
- Migration status page at `/migration-status`.
- RSS feed at `/rss.xml`.
- SEO metadata, Open Graph tags, Twitter Card tags, `robots.txt` and `sitemap.xml`.
- Article function footer with license, author, update date, tags and comment extension slot.
- Enhanced article reading page with metadata, table of contents and previous/next cards.
- Native audio playlists and an optional Meting/APlayer adapter.
- Sakurairo-style loading screen, floating tools and back-to-top button.
- Unified reveal motion for cards, sidebars, galleries and article blocks.
- Theme settings in `src/site.config.ts`.

## Local Development

Astro background mode may not stay alive in some Codex Windows sessions. For a stable local preview, build once and serve the static output:

```sh
pnpm run build
pnpm run preview:static
```

Then open:

```text
http://127.0.0.1:4321
```

Copy `.env.example` to `.env` only when you need to test production metadata with a real public URL.

## Content

Add posts in:

```text
src/content/blog
```

Add short notes in:

```text
src/content/shuoshuo
```

Add standalone pages in:

```text
src/content/pages
```

Posts and pages share this frontmatter shape:

```yaml
title: Example
description: Short summary
date: 2026-07-17
tags: [Astro]
category: 开发日志
author: Sakurairo
featured: true
```

## Migration Notes

This is a direct Astro theme migration inspired by `mirai-mamori/Sakurairo`.
WordPress-only runtime integrations are represented by static-friendly Astro equivalents: typed media data, configurable comment providers and native or Meting/APlayer music adapters.

The custom window scene from earlier experiments is kept behind `showWindowScene` in `src/site.config.ts`, but it is disabled by default so the homepage stays closer to Sakurairo's original full-screen cover.

See `docs/sakurairo-config-map.md` for the current option mapping between Sakurairo WordPress options and this Astro port.

See `docs/publishing.md` for the public-repository checklist, build workflow and hosting notes.

The `/theme-options` page renders the most important settings from `src/site.config.ts`, including global feature flags, homepage cover options, post layout, comments, music and sakura effects.

The `/migration-status` page and `docs/full-migration-audit.md` record the completed migration scope and its intentional WordPress/PHP boundaries.

SEO defaults live in `src/site.config.ts` under `theme.seo`. This repository is configured as a reusable example site: set `PUBLIC_SITE_URL` to the final GitHub Pages or hosted URL when publishing. Without it, generated metadata uses `https://example.com` and does not claim a personal production domain.

Social entries accept an `icon` key. The built-in mapping currently includes `github`, `rss`, `email`, `bilibili`, `youtube`, `x` and `link`; unknown values fall back to the first two letters of the label.

Some third-party visual effects in the upstream project have unclear origin notes, so this port rebuilds the visible theme behavior with local Astro/CSS/JS instead of copying those effect files.

## License

GPL-2.0, following the upstream Sakurairo project.
