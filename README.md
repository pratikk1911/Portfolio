# Pratik Kulkarni: portfolio

A one-page portfolio built with Next.js (App Router) and React. No UI or animation libraries: the motion is CSS, SVG and one canvas.

## Run locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run start
```

Google Fonts are downloaded at build time and served from the site itself, so the build needs internet access.

## Where things are

| What                                                                               | Where                                  |
| ---------------------------------------------------------------------------------- | -------------------------------------- |
| All text: projects, roles, skills, education, award, certifications, contact links | `src/data/portfolio.js`              |
| Colours, type and layout                                                           | `src/styles.css` (tokens at the top) |
| The live web behind the page                                                       | `src/components/WebCanvas.jsx`       |
| The spider you can drag to scroll                                                  | `src/components/SpiderThread.jsx`    |
| The city                                                                           | `src/components/Skyline.jsx`         |
| The interactive project illustrations                                              | `src/components/visuals/`            |
| The Employee of the Year section                                                   | `src/components/AwardSection.jsx`    |
| Page metadata, social image, icon                                                  | `app/`                               |
| Resume (linked from the hero's "Download resume" button)                           | `public/Resume.pdf`                  |

The project illustrations use simulated data. They are not product screenshots.

A product's `signal` in `portfolio.js` sets its colour everywhere, and picks its illustration in `ProjectsSection.jsx`. A project without a `signal` is listed under academic projects. To make a tool light up in the toolkit, use the same name in the project's `stack` and in `skillGroups`.

## Deploy

**Vercel:** import the repository. The production domain is picked up automatically.

**Anywhere else:** set `NEXT_PUBLIC_SITE_URL` when building. Without it, the sitemap, canonical link and social image point to localhost.

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.com -t portfolio .
docker run -p 3000:3000 portfolio
```
