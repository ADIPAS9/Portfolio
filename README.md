# Portfolio

A premium one-page portfolio website built for a Full Stack Web Developer targeting business clients. Showcases projects, tech stack, work process, and contact information with English and Polish language support.

## Features

- One-page layout with smooth scroll navigation
- Dark mode design with subtle animations (Framer Motion)
- English / Polish language switcher with persisted preference
- Featured project cards with live demo links
- SEO metadata, sitemap, and robots.txt
- Responsive, mobile-first layout
- Accessible markup with skip-to-content link

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Geist Sans & Geist Mono (Google Fonts)

## Installation

### Prerequisites

- Node.js 18.18 or later
- npm

### Setup

1. Clone the repository:

```bash
git clone https://github.com/adipas9/portfolio.git
cd portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Create your local environment file:

```bash
cp .env.example .env.local
```

4. Edit `.env.local` with your personal details:

```env
NEXT_PUBLIC_CONTACT_EMAIL=your@email.com
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GITHUB_URL=https://github.com/yourusername
```

> **Important:** Never commit `.env.local`. It is listed in `.gitignore`.

## Running Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

Run the linter:

```bash
npm run lint
```

## Deployment

This project works with any platform that supports Next.js:

- **[Vercel](https://vercel.com)** — recommended for Next.js (zero-config)
- **[Netlify](https://netlify.com)** — supports Next.js via adapter

Set the environment variables from `.env.example` in your hosting provider's dashboard before deploying.

## Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles & Tailwind theme
│   │   ├── layout.tsx           # Root layout & SEO metadata
│   │   ├── page.tsx             # Main page composition
│   │   ├── icon.svg             # Favicon
│   │   ├── apple-icon.svg       # Apple touch icon
│   │   ├── robots.ts            # robots.txt generator
│   │   └── sitemap.ts           # sitemap.xml generator
│   ├── components/
│   │   ├── layout/              # Navbar, Footer
│   │   ├── sections/            # Page sections (Hero, About, etc.)
│   │   ├── ui/                  # Reusable UI primitives
│   │   └── icons/               # Custom SVG icons
│   ├── lib/
│   │   ├── content.ts           # Projects, tech stack, navigation
│   │   ├── site-config.ts       # Environment-based site settings
│   │   ├── constants.ts         # Shared layout constants
│   │   ├── icon-maps.ts         # Lucide icon mappings
│   │   └── i18n/                # Translations & language provider
│   └── types/
│       └── css.d.ts
├── .env.example                 # Environment variable template
├── .gitignore
├── LICENSE
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## Customization

| What to change | Where |
|---|---|
| Contact email, site URL, social links | `.env.local` |
| Projects & tech stack | `src/lib/content.ts` |
| Translations (EN / PL) | `src/lib/i18n/translations.ts` |
| Colors & theme | `src/app/globals.css` |

## License

This project is licensed under the [MIT License](LICENSE).
