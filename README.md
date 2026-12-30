# Abhishek Mathews: personal site

My personal site and resume, built with Next.js 15, TypeScript, Tailwind CSS
and Framer Motion, and exported as a fully static site.

The design is dark and quiet: glass panels on near-black, a single champagne
accent, Familjen Grotesk for text and IBM Plex Mono for the terminal. All fonts
are self-hosted from `public/fonts`, so the site makes no third-party requests.

## What's on the site

- **Terminal intro.** The home page opens behind a small shell. Type `help` to
  see the commands, or `open` to unlock the site. The page is rendered
  underneath the whole time, so it stays crawlable and readable with
  JavaScript off, and it stays unlocked for the rest of the browser session. A small "Skip intro" link covers phones and
  screen readers, and the terminal button in the navbar brings the shell back.
- **Home page.** Hero with photo, resume download and contact links; highlights
  (outcomes from my Capital One work); the side projects, each with a
  screenshot and a link to its case study or write-up; experience timeline with tenure worked
  out from each role's dates; skills; education and certifications; a pointer
  to the Hobbies page; and a contact footer.
- **Projects page** (`/projects`). My side projects, Dawa, Mashle,
  Noidisbo and Blood Boy, with screenshots, a short write-up, the tools each one uses, and
  links to the live app (where there is one) and the repo.
- **Case study** (`/projects/mashle`). The long read on Mashle: what it is, what
  it had to do, the decisions behind it and what they cost, and how it's tested
  and shipped, with links to the files in its repository.
- **Hobbies page** (`/hobbies`). Video games, TV shows, reading, music and other things I do off
  the clock.
- **Back-to-top** control, page transitions, and scroll reveals. All motion
  respects `prefers-reduced-motion`. The navbar and the terminal are mounted
  once for the whole site, so moving between pages only fades the content
  under the navbar, and the terminal never comes back once opened.
- **One navbar everywhere.** The same five items sit in the same places on
  every page, with one highlight that slides to the current section or page.
  The logo goes home, and the terminal button works from any page.
- **Link previews and search.** Every page has a canonical URL and Open Graph
  and Twitter tags, so a pasted link shows a title, description and image
  (`public/og.jpg`). The build also writes `sitemap.xml` and `robots.txt`.

### Terminal commands

| Command      | What it does                                   |
| ------------ | ---------------------------------------------- |
| `help`       | List the commands                              |
| `whoami`     | A short introduction                           |
| `experience` | Where I have worked                            |
| `skills`     | Languages, platforms and tools                 |
| `education`  | Degrees and certifications                     |
| `projects`   | Side projects I'm building                     |
| `hobbies`    | What I do off the clock                        |
| `contact`    | Email, LinkedIn and GitHub                     |
| `resume`     | Link to my resume (PDF)                        |
| `clear`      | Clear the screen (or Ctrl+L)                   |
| `open`       | Unlock the site, e.g. `open experience`, `open projects` |

`open` accepts `experience`, `skills`, `education` and `contact` (scrolls to
that section) or `projects` and `hobbies` (goes to that page). Tab completes a
command, and the up and down arrows walk your history.

## Getting started

You need Node.js 18.18 or later (Node 20+ recommended).

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

On Windows, `install-deps.ps1` and `start-dev.ps1` do the same two steps, and
`add-to-path.ps1` adds Node.js to your user PATH. They use a hard-coded local
folder path, so edit `Set-Location` in them before use.

## Scripts

| Script                  | What it does                                  |
| ----------------------- | --------------------------------------------- |
| `npm run dev`           | Start the dev server on port 3000             |
| `npm run build`         | Build the static export into `out/`           |
| `npm run lint`          | Run ESLint                                    |
| `npm test`              | Run the Jest unit tests                       |
| `npm run test:watch`    | Jest in watch mode                            |
| `npm run test:coverage` | Jest with a coverage report                   |
| `npm run test:e2e`      | Run the Playwright end-to-end tests           |
| `npm run test:e2e:ui`   | Playwright in UI mode                         |
| `npm run og`            | Redraw the link-preview image, `public/og.jpg` |

Because `next.config.ts` sets `output: 'export'`, `npm start` (`next start`)
does not serve the build. To preview a production build, serve the `out/`
folder with any static server, for example `npx serve out`.

## Testing

- **Unit tests** live in `__tests__/` and use Jest with React Testing Library
  in jsdom. `test-utils/motionMock.tsx` stubs Framer Motion so components
  render without animation.
- **End-to-end tests** live in `e2e/` (home, navigation, terminal, hobbies,
  no-script) and use Playwright with Chromium. Playwright starts `npm run dev`
  itself, or reuses one already running on port 3000. Most specs skip the
  terminal by setting `sessionStorage["am-unlocked"] = "1"` before the page
  loads. Specs import `test` from `e2e/fixtures.ts`, whose `page.goto` waits
  until the page is interactive; `no-script.spec.ts` runs with JavaScript off.

To use a Chromium that's already installed instead of downloading one, point
Playwright at it:

```bash
PLAYWRIGHT_CHROMIUM_PATH=/path/to/chrome npm run test:e2e
```

## Project structure

```
app/
  layout.tsx            Root layout: metadata, font preloads, theme, backdrop,
                        and the navbar and terminal gate shared by every page
  page.tsx              Home page
  template.tsx          Page transition (content only)
  sitemap.ts  robots.ts Written to sitemap.xml and robots.txt at build time
  not-found.tsx         404 page
  projects/page.tsx     /projects
  projects/[slug]/page.tsx  /projects/<slug>, one page per case study
  hobbies/page.tsx      /hobbies
  globals.css           Design tokens (CSS variables), fonts, base styles
components/
  SiteGate.tsx          Locks the home page behind the terminal; wraps every
                        page from the layout so it remembers being opened
  Terminal.tsx          The terminal intro and its commands
  Navbar.tsx            Logo, the five nav items, terminal button, mobile menu;
                        identical on every page
  Hero.tsx  Highlights.tsx  FeaturedProjects.tsx  Experience.tsx  Skills.tsx
  Education.tsx
  OffTheClock.tsx  Footer.tsx  Projects.tsx  CaseStudy.tsx  Hobbies.tsx
  SectionHeader.tsx  SystemBackdrop.tsx  BackToTop.tsx  ThemeProvider.tsx
  MotionProvider.tsx
lib/
  profile.ts            Resume URL, contacts, experience, skills, education
  projects.ts           Side projects
  caseStudies.ts        Case studies, one per project that has one
  hobbies.ts            Hobbies
  site.ts               Site URL and the metadata shared by every page
scripts/
  og-image.mjs          Draws public/og.jpg (`npm run og`)
public/                 Photo, project screenshots, fonts, icons, manifest
__tests__/              Jest unit tests
e2e/                    Playwright tests
```

## Updating content

Content lives in `lib/`, and both the page sections and the terminal read from
it, so the two never disagree.

- **Experience, skills, education, certifications, contacts, resume link:**
  `lib/profile.ts`. Tenure and "years at" labels are computed from each role's
  `period`.
- **Side projects:** `lib/projects.ts`. Screenshots go in `public/projects/`.
  The home page features the first four in that file
  (`components/FeaturedProjects.tsx`), so reorder them there to change which
  ones appear and in what order.
- **Case studies:** `lib/caseStudies.ts`. An entry there with a project's slug
  gets its own page at `/projects/<slug>`, a "Read the case study" link on the
  Projects page, its card on the home page pointed at it, and a place in the
  sitemap. Everything in the Mashle one is
  taken from that project's README and code, so recheck it when Mashle changes.
- **Hobbies:** `lib/hobbies.ts`. Items still titled with a placeholder (such as
  "Book Title") are hidden from the page and the terminal; a hobby with nothing
  else shows as a plain card until you fill it in. The Side Projects list is
  built from `lib/projects.ts`.
- **Hero copy and photo:** `components/Hero.tsx`, photo at
  `public/portrait.webp`. Export a new photo at about 1000 px wide with its
  metadata removed: phone photos carry the place they were taken.
- **Domain and link previews:** `SITE_URL` in `lib/site.ts`. The preview image
  has the role, tagline and domain drawn into it, so after changing any of
  those (or the photo), update `scripts/og-image.mjs` and run `npm run og`.
- **Highlights:** the `outcomes` array in `components/Highlights.tsx`.
- **Navigation:** `navItems` in `components/Navbar.tsx`. An item with a
  `section` is a section of the home page; one without is a page of its own.
  A new page should also be added to `PAGES` and `COMMANDS` in
  `components/Terminal.tsx`, so the terminal can open it. A page
  does not render the navbar itself (the layout does); give it its metadata
  with `pageMetadata` and add its path to `ROUTES` in `lib/site.ts`.
- **Colors:** CSS variables at the top of `app/globals.css`. The site is dark
  only (`ThemeProvider` forces the dark theme).

## Deployment

`npm run build` writes a static site to `out/`, which can go on any static
host. On Vercel, connect the repo and it builds automatically; on Netlify or
GitHub Pages, publish the `out/` folder.

## Tech

Next.js 15 (App Router, static export), React 18, TypeScript, Tailwind CSS 3,
Framer Motion 11, next-themes, Lucide icons, Jest 30 with React Testing Library,
and Playwright.
