# Full Sakurairo to Astro Migration Audit

This audit defines “complete migration” for the public Astro example. It covers user-visible templates, configurable theme behavior and static-friendly equivalents. WordPress, PHP, Kirki and cron internals are not copied; their output is represented by Astro configuration, content collections or documented adapters.

## Theme shell and appearance

- [x] Header, navigation, mobile menu, cover, avatar/text logo and search overlay.
- [x] Light/dark mode, theme colors, typography, radii, opacity and content-style configuration.
- [x] Full/partial cover behavior, waves, down arrow, cover filter and entrance motion.
- [x] Sakura canvas, loading screen, reading progress, floating tools and back to top.
- [x] Footer direction, footer sakura state, custom text, quote and ICP slot.
- [x] Random cover selection and cover-derived theme color.
- [x] Optional particle background compatible with reduced-motion preferences.

## Homepage and lists

- [x] Notice, information capsules, exhibition area, article area and sidebar widgets.
- [x] Alternate thumbnail cards, sticky ordering, metadata, categories and tags.
- [x] Archive, author, category, tag, search and empty-state templates.
- [x] Ticket-style and compact post list variants.
- [x] Load-more pagination mode with a static fallback.
- [x] Optional home shuoshuo strip matching upstream behavior.

## Articles and content

- [x] Article hero, metadata, reading time, table of contents and neighbor cards.
- [x] Copyright/license block, author metadata, update date and tags.
- [x] Markdown/MDX content with Sakura and GitHub content-style modes.
- [x] Reward panel, copy-code button, image gallery and lightbox.
- [x] Shortcode-equivalent Astro components for notices, buttons, galleries and media embeds.
- [x] Per-post cover background and highlight color options.

## Comments and media

- [x] Static comment preview and provider configuration model.
- [x] Functional Giscus adapter.
- [x] Functional Waline adapter.
- [x] Functional Twikoo adapter.
- [x] Functional native audio playlist with configurable tracks.
- [x] Optional Meting/APlayer compatibility adapter.

## Special pages and data adapters

- [x] Links, exhibition, Bangumi and Steam display pages.
- [x] Shuoshuo content collection and page.
- [x] Bilibili favorites page.
- [x] Followed-video page.
- [x] Typed data adapters and example data for Bangumi, Bilibili, MyAnimeList and Steam.
- [x] Feed metadata parity and language alternates.

## Distribution and quality

- [x] SEO, canonical, Open Graph, Twitter Card, RSS, robots and sitemap.
- [x] Error page, responsive layout, keyboard controls and reduced-motion baseline.
- [x] GPL-2.0 attribution, example environment and GitHub build workflow.
- [x] Complete theme option reference generated from the final configuration.
- [x] Automated route/link validation.
- [x] Final visual QA on desktop and mobile for home, article and media routes.
- [x] GitHub release documentation and version 1.0 readiness review.
