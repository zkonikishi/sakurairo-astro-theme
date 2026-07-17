# Release Readiness

Version 1.0 is ready as a public example repository. The checks below are the repeatable release gate for future changes.

## Required checks

- `pnpm install --frozen-lockfile`
- `pnpm run verify`
- Desktop visual review of the home page, article page, archive, search, exhibition and special media pages.
- Mobile review at a narrow viewport, including navigation, search, cards, comments and player controls.
- Keyboard review for navigation, search, lightbox, code copy, reward panel and floating tools.
- Reduced-motion review with operating-system motion reduction enabled.
- Verification that no personal domain, API key, comment credential or private media URL is committed.

## Publishing gates

- Keep `PUBLIC_SITE_URL=https://example.com` in the reusable branch.
- Configure the real demo URL only in the hosting environment.
- Add repository and live-demo URLs to README after the GitHub repository exists.
- Do not enable GitHub Pages project-subpath hosting until base-path behavior is tested.
- Preserve the upstream Sakurairo attribution and GPL-2.0 license.
