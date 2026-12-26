# AJ Photo Shop

An editorial photography and event studio website built with React, TypeScript,
Vite, and Tailwind CSS.

## Add the studio's photos

Place owned, licensed, optimized images in the matching folders under
`public/images/`:

- `hero/` — opening wedding and event imagery
- `wedding/` — wedding gallery selections
- `events/` — receptions, celebrations, and corporate events
- `editing-samples/` — matched original and edited examples

Files in `public/` are served from the site root. For example,
`public/images/wedding/ceremony.webp` is referenced as
`/images/wedding/ceremony.webp`. Replace the external image URLs in
`src/data/heroImages.ts` and `src/data/portfolio.ts`. The before/after section
currently uses an illustrative color-grade preview; replace it with a matched
original and edited pair in `src/data/portfolio.ts`.

Prefer compressed WebP or AVIF images and keep each image's subject in mind when
replacing a crop. Gallery tiles reserve their aspect ratios to reduce layout
shift.

## Studio contact details

Edit `src/data/siteConfig.ts` to update the studio name, tagline, WhatsApp
number, phone, email, Instagram URL, studio address, and service areas. Use the
WhatsApp number with its country code (digits only is recommended); it is used
for direct WhatsApp contact and package quote links. Contact and social links
are omitted from the footer until their configuration values are filled in.

## Run locally

```sh
npm install
npm run dev
```

Type-check and create a production build:

```sh
npx tsc --noEmit
npm run build
npm run preview
```

## Deploy from GitHub

First, create a GitHub repository for this project and push the project root:

```sh
git init
git add .
git commit -m "Initial AJ Photo Shop site"
git branch -M main
git remote add origin https://github.com/<your-account>/aj-photo-shop.git
git push -u origin main
```

### Netlify

1. Sign in to Netlify and choose **Add new site → Import an existing project**.
2. Connect GitHub, select the repository, and choose the branch to deploy.
3. Set the build command to `npm run build` and the publish directory to `dist`.
4. Choose the free plan if available for your account, then deploy the site.
5. Later pushes to the connected branch trigger a new deployment.

`public/_redirects` is copied into the build output and supplies Netlify's
single-page fallback (`/* /index.html 200`).

### Vercel

1. Sign in to Vercel and choose **Add New → Project**.
2. Import the GitHub repository and select the Vite framework preset.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Choose the free plan if available for your account, then deploy.
5. Later pushes to the connected branch trigger a new deployment.

This site currently uses page anchors rather than client-side routes, so it does
not need a `vercel.json` rewrite. Hosting plan availability and limits can
change; check the provider's current terms when deploying.
