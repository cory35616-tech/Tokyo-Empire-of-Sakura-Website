# Deploy TOKYO: EMPIRE OF SAKURA on Cloudflare Pages (Free)

This is a static site. It requires no paid server, build command, or environment variables.

## Direct upload
1. Sign in or create a free Cloudflare account: https://dash.cloudflare.com/sign-up
2. Open Workers & Pages: https://dash.cloudflare.com/?to=/:account/workers-and-pages
3. Choose **Create application** → **Pages** → **Upload assets** (the wording may vary).
4. Create a project named `tokyo-empire-of-sakura`.
5. Upload the contents of this folder (the folder containing `index.html`, `styles.css`, `app.js`, `assets/`, `data/`, and `schematics/`). Do not upload the parent ZIP as a nested folder.
6. Deploy. Cloudflare will provide a `*.pages.dev` address after the deployment succeeds.

## Git-connected deployment
Alternatively, push this folder to a Git repository and create a Pages project connected to it. Use the folder as the project root. For this plain HTML site, leave the build command empty and set the output directory to `.`.

## Included deployment configuration
- `_headers`: basic browser security headers and static asset caching.
- `_redirects`: single-page fallback route.
- `.nojekyll`: prevents Jekyll processing if mirrored to GitHub Pages.

## Notes
- The site is static HTML/CSS/JavaScript and reads local JSON data files.
- No Seele API key, private credential, or backend secret belongs in this public website.
- The Cloudflare account owner must complete the upload and accept the host's terms. This package is deployment-ready but is not itself a live deployment.