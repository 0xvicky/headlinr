# NewsAI

A modern React + Vite news search UI built with Tailwind CSS and Framer Motion.

## Setup

```bash
npm install
npm run dev
```

## Tailwind CSS setup

This project uses Tailwind CSS with Vite. The configuration files are:

- `tailwind.config.js`
- `postcss.config.js`
- `src/index.css`

Install the required packages with:

```bash
npm install -D tailwindcss postcss autoprefixer
npm install framer-motion
```

Then run the dev server:

```bash
npm run dev
```

## App details

- Single-page React app
- Dark mode UI
- Search input with Enter submit
- Animated news cards via Framer Motion
- Backend request to `/api/news`
