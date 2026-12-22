# mezbaur.vercel.app

Source for my portfolio site, live at [mezbaur.vercel.app](https://mezbaur.vercel.app).

A Next.js (App Router) site whose pages are prerendered as static HTML at build time. All
content (profile, experience, education, projects and skills) lives in JSON files under
`src/lib/`, so updating the site means editing data, not components. The contact form sends
mail through EmailJS; there is no backend.

## Stack

Next.js 16 · React 19 · plain CSS (light and dark themes) · EmailJS · Vercel

## Editing content

| File | Content |
|---|---|
| `src/lib/profile.json` | name, role, photo, CV link, intro, the proof line under it, About text (`summary`), social links |
| `src/lib/experience.json` | work history |
| `src/lib/education.json` | education |
| `src/lib/projects.json` | projects; the first five appear on the home page |
| `src/lib/skills.json` | skills by group |

A project's `description` is its full text, shown on `/all-projects`. The five on the home page
show their `summary` there instead: two short sentences, the problem and then what was built.
An optional `note` is set as a small line of its own, such as how the project was made.

A project shows one of two things next to its text:

- `"image": "/projects/name.webp"`: a screenshot, 16:10, kept in `public/projects/`.
- `"figure": "name"`: a small working drawing of what the project does, for projects with no
  interface to photograph. The names are listed in `src/components/figures/index.js`.

A project with neither shows its text alone.

## Running locally

```bash
npm install
npm run dev      # development server on http://localhost:3000
npm run build    # production build in .next/
npm start        # serve the production build
npm run lint     # check the code with ESLint
```

Routes live in `src/app/` (`/`, `/all-projects`, `/contact`) and render the page components
in `src/views/`. Stylesheets are imported once, in order, by `src/app/layout.jsx`. The site's
address, used by its metadata, `sitemap.xml` and `robots.txt`, is in `src/others/site.js`.
