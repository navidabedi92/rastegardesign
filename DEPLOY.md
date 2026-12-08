# Putting the portfolio online

The site is static: `npm run build` writes plain files (HTML, CSS, JS, images,
videos) to `out/`. Any web server or static host can serve that folder.

## 1. Before every publish: the site address

In `src/content/site.ts`, set `url` to the real address, without a slash at the
end:

```
url: "https://zahrarastegar.com",
```

It's used for link previews (LinkedIn, WhatsApp, email), `sitemap.xml` and
`robots.txt`. While it's empty, `npm run build` prints a reminder. Change it,
then rebuild.

## 2a. Option A: Navid's server (Docker + nginx)

Files: `Dockerfile`, `.dockerignore`, `deploy/nginx.conf`,
`deploy/portfolio-headers.conf`.

```
docker build -t zahra-portfolio .
docker run -d --name zahra-portfolio --restart unless-stopped -p 8080:80 zahra-portfolio
```

- The container serves plain HTTP on port 80 (mapped to 8080 above). Put it
  behind the server's existing reverse proxy for HTTPS and the domain, like the
  other sites there.
- What nginx does: clean page addresses (`/work/moneyx/`), the site's own 404
  page, gzip, long caching for build files (one year, their names change with
  every build), a week for images/videos/fonts, no caching for pages and the
  résumé (so updates show at once), video range requests (Safari), and basic
  security headers.
- To update the site: pull the new version, then build and run again (stop and
  remove the old container first).

## 2b. Option B: a static hosting service

- Build command: `npm run build` · Output folder: `out` · Node 20 or newer.
- GitHub Pages: `public/.nojekyll` is already there (without it GitHub hides the
  `_next` folder and the site loads unstyled). For a custom domain, add a
  `public/CNAME` file containing just the domain.
- Cloudflare Pages, Netlify and similar: set the build command and folder above.
- Check the provider's terms for your country before you sign up.

## 3. After the first publish

1. Open the site on a phone, a tablet and a computer.
2. Paste the address into LinkedIn's Post Inspector
   (linkedin.com/post-inspector) to check the preview image and text.
3. Add the address to Google Search Console and submit `/sitemap.xml`, so the
   site shows up when someone searches your name.
4. Add the portfolio link to the résumé (`resume/resume.html`, contact line)
   and regenerate the PDF (see the note at the top of that file).

## Testing locally

`npm run build`, then `npm start` serves `out/` like the real site
(http://localhost:3000). If Windows blocks port 3000 (EACCES), use
`npx serve@latest out -l 3005`.
