# Tensense Global — Website

Static HTML/CSS/JS front end, hosted on Vercel, with serverless functions in `/api` for back-end features (contact form email and similar).

## Folder structure

```
/                          ← repo root = Vercel project root
├── index.html             Home page
├── 404.html               Not-found page (served automatically by Vercel)
├── vercel.json            Clean URLs, caching and security headers
├── package.json           Node settings and back-end dependencies
├── .env.example           Environment variables the back end needs
│
├── api/                   Vercel Serverless Functions (back end)
│   └── contact.js         POST /apicontact.html (email sending not wired yet)
│
└── assets/
    ├── css/
    │   ├── base.css             Design tokens, reset, utilities
    │   ├── layout/header.css    Navigation bar, mega menu, search
    │   ├── sections/hero.css    Hero section and image mosaic
    │   └── animations.css       Reveal-on-scroll
    ├── js/
    │   ├── main.js              Entry point (ES module)
    │   └── modules/
    │       ├── navigation.js    Mobile menu and mega menu
    │       ├── search.js        Search overlay
    │       └── reveal.js        Scroll animations
    ├── images/
    │   ├── logo/                Logo and favicon
    │   └── work/                Portfolio and hero images
    └── fonts/                   Self-hosted fonts (optional)
```

## Adding pages

Create the HTML file at the root, for example `about.html`. With `cleanUrls` it is served at `about.html`. Copy the `<head>` and `<header>` from `index.html`, then add a stylesheet for the new page in `assets/css/sections/`.

## Adding back-end features

Every file in `api/` becomes an endpoint: `apicontact.html.js` is served at `/apicontact.html`. Install packages with `npm install <name>`. Add secrets in Vercel under Project → Settings → Environment Variables.

## Vercel settings

- Framework Preset: **Other**
- Root Directory: **empty** (the repo root)
- Build Command and Output Directory: **empty**

## Local development

```bash
npm i -g vercel
vercel dev        # runs the site and /api functions at http://localhost:3000
```
