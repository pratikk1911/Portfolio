# Pratik Kulkarni — Portfolio

A responsive React + Vite portfolio starter with a modern dark visual direction.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```
The production output is generated in `dist/`.

## Before publishing
Update the following in `src/main.jsx`:
- `profile.email`: replace `YOUR_EMAIL@example.com` with your professional email.
- `profile.linkedin`: replace the placeholder with your LinkedIn profile URL.
- `profile.github`: replace the placeholder with your GitHub profile URL.
- Review all project descriptions and project statuses. YourHelp and BloodConnect are deliberately labelled to avoid presenting planned work as completed/live products.
- Review the experience summary and add exact employment dates/approved details if desired.

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. Sign in to Vercel and import the repository.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

## Custom domain
After purchasing a domain, add it in Vercel → Project → Settings → Domains and follow the DNS records Vercel provides. A domain purchase is separate from free hosting.

## Notes
- This starter does not include a backend or contact form submission endpoint. The email CTA uses `mailto:`.
- The visual code card is decorative, not a live editor.
- The Google Fonts stylesheet requires an internet connection; system fallbacks remain available.
