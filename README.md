# Abhishek Mathews - Resume Website

A resume website built with Next.js and TypeScript, set as an editorial page:
Jost for display type, Public Sans for reading, and a palette taken from the
portrait (granite paper, ink, one pine green), with a dark theme.

## Features

- **Terminal intro**: The page opens on a prompt that says hello and suggests `help`. Commands (`about`, `experience`, `skills`, `education`, `contact`, `resume`, `theme`, `clear`, `open [section]`) read from the same content as the page; `open` unlocks the site. Unlocking is remembered for the tab session, and a Skip intro button is always there.
- **Editorial layout**: A headline that states the offer, the portrait, two lead stories, one large outcome figure, an experience index, skills as a definition list, and a page-wide "Say hello." close
- **Single content source**: `lib/content.ts` holds the résumé facts for both the sections and the terminal
- **Quiet motion**: Scroll reveals and the terminal hand-off, all off under `prefers-reduced-motion`
- **Accessible**: Skip link, semantic landmarks, the locked site kept `inert`, focus moved to the right heading on unlock
- **Static Export**: Exported as static HTML; fonts are self-hosted (OFL)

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
