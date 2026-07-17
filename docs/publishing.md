# Publishing the Example Repository

This project is prepared to be published as a public GitHub example repository before it is connected to a production website.

## Repository publication

1. Create an empty GitHub repository.
2. Push this project to its `main` branch.
3. Confirm that the **Build example site** workflow passes.
4. Add the repository URL and a screenshot to the README after the first push.
5. Keep the repository description focused on the Astro migration and credit the upstream Sakurairo project.

The workflow verifies the static build and deploys the `main` branch to GitHub Pages using GitHub's short-lived deployment identity. It does not need repository secrets.

## Demo URL

Set `PUBLIC_SITE_URL` to the final public URL in the selected hosting platform. This value is used for canonical links, Open Graph metadata, RSS, `robots.txt` and `sitemap.xml`.

The default is `https://example.com`, which is intentionally non-personal and safe for forks. Do not replace it with a maintainer's personal domain in the reusable branch.

## GitHub Pages

GitHub Pages project sites live below `/<repository-name>/`. Set `PUBLIC_SITE_URL` to the GitHub Pages origin and `PUBLIC_BASE_PATH` to the repository path. The included workflow uses `https://zkonikishi.github.io` and `/sakurairo-astro-theme`; forks should replace those two values.

## Later production hosting

Production hosting can be added independently after the example repository is reviewed. Keep provider-specific credentials outside Git and configure them in the hosting platform.
