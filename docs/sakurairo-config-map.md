# Sakurairo Option Map

This file tracks how common Sakurairo WordPress options map into the Astro port.

| Sakurairo area | WordPress option or template | Astro field or file | Status |
| --- | --- | --- | --- |
| Site title | `blogname`, theme header | `theme.title` | Migrated |
| Subtitle | `description`, author profile copy | `theme.subtitle` | Migrated |
| Hero cover | `cover_cdn`, `random_graphs`, `layouts/imgbox.php` | `theme.cover` | Migrated |
| Avatar / text logo | `personal_avatar`, `text_logo` | `theme.avatar`, `theme.useTextLogo`, `theme.textLogo` | Migrated |
| Typed signature | `signature_text`, `signature_text_line` | `theme.typed`, `theme.signature` | Migrated |
| Social icons | `layouts/all_opt.php`, social icon options | `theme.social`, `SocialLinks.astro` | Migrated with extensible icon mapping |
| Header style | header transparent / sticky behavior | `theme.headerStyle` plus `Header.astro` | Migrated |
| Search overlay | header search / search template | `theme.features.search`, `/search` | Configurable |
| Dark mode | frontend theme toggle | `theme.features.darkMode` | Configurable |
| Reading progress | article scroll progress | `theme.features.readingProgress` | Configurable |
| Loading screen | page transition / preload visual | `theme.features.loadingScreen`, `SakurairoEnhancements.astro` | Configurable |
| Floating tools | back-to-top and quick actions | `theme.features.backToTop`, `theme.features.floatingTools` | Configurable |
| Motion reveal | frontend scroll animation | `theme.features.motion`, `SakurairoEnhancements.astro` | Configurable |
| Home modules | `homepage_components` | `theme.homeComponents` | Migrated |
| Notice bar | notice / announcement options | `theme.notice` | Migrated |
| Post cards | `tpl/content-thumbcard.php` | `theme.cardStyle`, `PostCard.astro` | Configurable |
| Article footer | `tpl/section-article-function.php` | `theme.features.postCopyright`, `PostCopyright.astro` | Configurable |
| Article metadata | post info bar | `theme.features.articleMeta`, `posts/[id].astro` | Configurable |
| Table of contents | article headings / sidebox | `theme.features.toc`, `posts/[id].astro` | Configurable |
| Post neighbors | previous / next post navigation | `theme.features.postNavigationCards`, `posts/[id].astro` | Configurable |
| Comments | `comments.php` | `theme.features.comments`, `theme.comments`, `Comments.astro` | Functional adapters |
| Shuoshuo | custom post type `shuoshuo` | `src/content/shuoshuo`, `/shuoshuo` | Migrated |
| Archive page | `archive.php`, `user/page-archive.php` | `/archive` | Migrated |
| Links page | `user/page-links.php` | `/links` | Migrated |
| Exhibition page | `exhibition.php` | `/exhibition` | Migrated |
| Bangumi | `user/page-bangumi.php` | `/bangumi`, `src/data/media.ts` | Typed static adapter |
| Steam | `user/page-steam.php` | `/steam`, `src/data/media.ts` | Typed static adapter |
| Search | `search.php` | `/search`, header search overlay | Migrated as static search |
| SEO metadata | WordPress head metadata | `BaseLayout.astro`, `theme.seo` | Migrated |
| Robots | robots / crawler hints | `/robots.txt` | Migrated |
| Sitemap | sitemap output | `/sitemap.xml` | Migrated |
| Sakura effect | frontend sakura animation | `theme.features.sakura`, `theme.effects.sakura`, `Petals.astro` | Configurable |
| Music player | APlayer / Meting options | `theme.features.music`, `theme.music`, `MusicPlayer.astro` | Functional adapters |
| License | article license options | `theme.defaultLicense` | Migrated |
| Optional window scene | Astro-only experiment | `theme.hero.showWindowScene` | Disabled by default |
| Theme option reference | Astro theme documentation | `/theme-options` | Added |
| Migration status | migration tracking | `/migration-status`, `docs/theme-migration-checklist.md` | Added |

## Notes

- WordPress-only runtime behavior is represented by build-time content, typed static data or configurable browser-side adapters.
- Third-party visual effects with unclear origin are not copied directly.
- Plugin and resource-pack pages are intentionally out of scope for the current migration pass.
