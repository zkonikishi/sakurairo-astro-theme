# Publishing the Example Repository

This project is prepared to be published as a public GitHub example repository before it is connected to a production website.

## Repository publication

1. Create an empty GitHub repository.
2. Push this project to its `main` branch.
3. Confirm that the **Build example site** workflow passes.
4. Add the repository URL and a screenshot to the README after the first push.
5. Keep the repository description focused on the Astro migration and credit the upstream Sakurairo project.

The workflow only verifies the static build. It does not deploy anywhere and does not need credentials.

## Demo URL

Set `PUBLIC_SITE_URL` to the final public URL in the selected hosting platform. This value is used for canonical links, Open Graph metadata, RSS, `robots.txt` and `sitemap.xml`.

The default is `https://example.com`, which is intentionally non-personal and safe for forks. Do not replace it with a maintainer's personal domain in the reusable branch.

## GitHub Pages note

GitHub Pages project sites normally live below `/<repository-name>/`. This theme currently uses root-relative page and asset paths, which are ideal for a custom domain or root deployment. A repository-subpath deployment should only be enabled after the route and asset base path is selected and tested.

## Later production hosting

Production hosting can be added independently after the example repository is reviewed. Keep provider-specific credentials outside Git and configure them in the hosting platform.
