# PACEGRO — Financial Advisory & Technology Consulting

Static-first Next.js (App Router) + TypeScript + Tailwind CSS marketing website for **Pacegro**, built with zero custom backend and designed to deploy for $0/month on **GitHub Pages** or **Cloudflare Pages**.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Static Build

```bash
npm run build
```

Outputs a pure static site to `out/` (including `sitemap.xml`, `robots.txt`, and `.nojekyll`).

## Zero-Backend Configuration

Copy `.env.example` to `.env.local` (or set Repository Variables in GitHub / Environment Variables in Cloudflare Pages):

- `NEXT_PUBLIC_CAL_URL` — Free [Cal.com](https://cal.com) (or Calendly) link for live inline scheduling inside the consultation modal.
- `NEXT_PUBLIC_WEB3FORMS_KEY` — Free [Web3Forms](https://web3forms.com) access key for Contact Form email notifications and spam protection.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — Google Analytics 4 measurement ID (`G-...`).
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Google Search Console verification token.
- `NEXT_PUBLIC_CONTACT_EMAIL` — Business email address (default `hello@pacegro.com`).

## Publishing New Insights Articles

Add a `.md` file to `content/insights/` with YAML frontmatter (`title`, `date`, `category`, `readTime`, `excerpt`, `author`). Push to `main` to auto-deploy, or connect [PagesCMS](https://pagescms.org) directly to the repo for a browser editor.
