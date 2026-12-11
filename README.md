# taruneswar.com

Source for my personal site, [taruneswar.com](https://www.taruneswar.com): education, experience, projects, and skills on a single page.

Built with Next.js 14, TypeScript, and Tailwind CSS, and deployed on Vercel. Every push to `main` goes to production.

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Most of the content lives in [`src/data/resume-data.tsx`](./src/data/resume-data.tsx). The page layout is in [`src/app/page.tsx`](./src/app/page.tsx).

## Run with Docker

```bash
docker compose build
docker compose up -d
docker compose down
```

## Credits

This site began as a fork of the open-source [Minimalist CV](https://github.com/BartoszJarocki/cv) template, and has since been rebuilt and redesigned. It's released under the [MIT License](./LICENSE).
