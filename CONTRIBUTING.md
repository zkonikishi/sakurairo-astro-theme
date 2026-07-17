# Contributing

Thanks for helping improve Sakurairo Astro Theme.

## Before opening a pull request

1. Install dependencies with `pnpm install`.
2. Start the development site with `pnpm run dev`.
3. Build the complete static site with `pnpm run build`.
4. Keep theme-facing options in `src/site.config.ts` whenever possible.
5. Update `docs/sakurairo-config-map.md` when a Sakurairo option is migrated.

## Project boundaries

- This repository is an independent Astro migration of the Sakurairo visual and content structure.
- WordPress-specific services should be implemented as optional adapters or static fallbacks.
- Do not commit personal domains, API keys, private playlists, comment-system secrets or analytics credentials.
- Preserve upstream attribution and GPL-2.0 compatibility.

## Content and visual changes

Example posts should remain fictional and reusable. New motion should respect `prefers-reduced-motion`, and interactive controls should remain usable from a keyboard.
