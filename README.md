# Too Fit Fitness

Marketing site for Too Fit Fitness, personal training in St. Albert, AB with Jessica Rose.

Built with Vite, React, TypeScript, Tailwind CSS v4 and React Router. Hosted on Netlify.

## Develop

```sh
npm install
npm run dev
```

## Build

```sh
npm run build   # outputs to dist/
```

## Netlify

- `netlify.toml` sets the build command, publish folder and the SPA redirect so `/services`, `/pricing` and `/contact` load directly.
- The contact form uses Netlify Forms. A hidden copy of the form in `index.html` lets Netlify detect it at deploy time; the React form submits to it with `fetch`. Submissions show up under **Forms** in the Netlify dashboard, where email notifications can be turned on.

## Content

Page copy, prices, testimonials and certifications live in `src/data/content.ts`.
