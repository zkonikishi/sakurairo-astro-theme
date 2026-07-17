# Sakurairo Astro Theme Migration Checklist

This checklist tracks the current state of the Sakurairo-to-Astro migration.

## Completed

- Full-screen home cover with avatar / text logo switch.
- Typed signature, social links, waves and down-arrow cue.
- Configurable social icon mapping shared by the hero and profile widget.
- Blog, page and shuoshuo content collections.
- Home notice, exhibition cards, post list and sidebar widgets.
- Archive, category, tag, author, links, exhibition, search, Bangumi and Steam routes.
- Static RSS feed.
- Canonical URL, Open Graph, Twitter Card, robots.txt and sitemap.xml.
- Static search overlay and search page.
- Article metadata panel, table of contents, copyright block, comment adapters and previous / next cards.
- Sakura canvas effect, loading screen, back-to-top and floating tools.
- Config-driven feature flags in `src/site.config.ts`.
- Theme options reference page at `/theme-options`.
- Mobile navigation, search, post cards, article page and player refinements.

## Static-site adapters

- Comments: static preview plus functional `giscus`, `waline` and `twikoo` providers.
- Music: native audio playlists plus an optional Meting/APlayer provider.
- Media: typed example data for Bangumi, Bilibili, MyAnimeList and Steam, replaceable with public build-time JSON.

## Recommended next migration targets

1. Add the final repository and live-demo URLs after the GitHub repository exists.
2. Configure `PUBLIC_SITE_URL` in the chosen hosting environment.
3. Replace example content and optional service credentials for a personal deployment.

## Out of scope for now

- Plugin and resource-pack pages.
- Minecraft server files, Java plugins, server jars or event configuration.
- Cloudflare deployment, unless explicitly requested.
