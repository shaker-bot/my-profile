# Abhishek Mathews - Resume Website

A resume website built with Next.js, TypeScript, and Framer Motion. This is
design option C, "warm modern": a light page in the portrait's own light
(granite sand, warm ink, one clay accent), set in Anybody and Public Sans,
with IBM Plex Mono only where something is typed.

## Features

- **Terminal intro**: The first screen is a small shell that says hello and suggests `help`. Typing `unlock` (or pressing "Open the site") unlocks the page, and the terminal window docks into the hero, where it keeps working (`experience`, `skills`, `contact` and more scroll the page). Unlocking is remembered for the browser session.
- **One held moment**: "What changed when the work shipped" pins for three screens while four measured outcomes take turns at poster scale.
- **Quiet motion**: One 16px rise on a single expo-out curve, a reading rail that fills through the experience list, a scroll progress line under the navbar. Everything shows its finished state under `prefers-reduced-motion`.
- **One source of content**: `lib/profile.ts` feeds both the page and the terminal.
- **Light and dark**: Light by default, with a warm dark theme behind the toggle (or `theme` in the terminal).
- **Accessible**: Skip link, semantic landmarks, the page is `inert` behind the terminal, a no-typing way in, and visible focus states.
- **Static Export**: Exported as static HTML.

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Or use the PowerShell script:

```powershell
.\start-dev.ps1
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the site.

### Build

Build the static site for production:

```bash
npm run build
```

This will generate a static export in the `out` directory.

### Start Production Server

After building:

```bash
npm start
```

## Project Structure

```
claude-resume-site/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page combining all components
│   └── globals.css         # Global styles
├── components/
│   ├── Hero.tsx            # Hero section with profile picture
│   ├── Experience.tsx      # Work experience timeline
│   ├── Education.tsx       # Education and certifications
│   ├── Skills.tsx          # Skills categorized by type
│   └── Footer.tsx          # Footer with social links
├── public/                 # Static assets
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

## Technologies Used

- **Next.js 15**: React framework for production
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Lucide React**: Icon library

## Customization

To customize the content:

1. **Personal Information**: Edit the data in [components/Hero.tsx](components/Hero.tsx)
2. **Work Experience**: Modify the `experiences` array in [components/Experience.tsx](components/Experience.tsx)
3. **Education**: Update the `education` array in [components/Education.tsx](components/Education.tsx)
4. **Skills**: Customize `skillCategories` in [components/Skills.tsx](components/Skills.tsx)
5. **Profile Picture**: Replace the placeholder in [components/Hero.tsx](components/Hero.tsx) with an actual image

## Deployment

This site can be deployed to:

- **Vercel**: Connect your GitHub repo to Vercel for automatic deployments
- **Netlify**: Deploy the `out` folder after running `npm run build`
- **GitHub Pages**: Push the `out` folder to a gh-pages branch
- **Any static hosting**: Upload the contents of `out` folder

## License

This project is open source and available for personal use.
