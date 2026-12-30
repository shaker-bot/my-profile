/*
  Side projects shown on /projects. Content lives here, apart from the
  markup in components/Projects.tsx, so a redesign only has to restyle
  the component and never touches the copy.
*/

export interface ToolGroup {
  /** e.g. "Build", "Data", "Deploy". */
  label: string;
  tools: string[];
}

export interface Project {
  slug: string;
  name: string;
  /** One line on what the app is for. */
  tagline: string;
  /** Two or three sentences of detail under the tagline. */
  summary: string;
  status: string;
  platforms: string;
  /** Served from /public. */
  screenshot: { src: string; alt: string; width: number; height: number };
  repo: string;
  live?: string;
  toolGroups: ToolGroup[];
}

export const projects: Project[] = [
  {
    slug: "dawa",
    name: "Dawa",
    tagline: "Keep track of the medicines you give to the people you care for.",
    summary:
      "A medication tracker for caregivers looking after a parent, a partner or a child. Today's doses with Given and Skip, refill warnings, FDA label side effects, and interaction checks against each person's medicines and allergies, quoted straight from the label.",
    status: "In progress",
    platforms: "iOS · Android · Web",
    screenshot: {
      src: "/projects/dawa.jpg",
      alt: "Dawa's Today screen: two of five doses recorded, a refill warning for Metformin, and doses grouped by time with Given and Skip buttons.",
      width: 1600,
      height: 1000,
    },
    repo: "https://github.com/shaker-bot/dawa",
    live: "https://dawa-eta.vercel.app",
    toolGroups: [
      { label: "Build", tools: ["Expo", "React Native", "Expo Router", "TypeScript", "Zustand", "Reanimated"] },
      { label: "Data", tools: ["Postgres", "RxNorm", "openFDA", "DailyMed", "xAI Grok API"] },
      { label: "Auth", tools: ["WorkOS AuthKit", "expo-secure-store"] },
      { label: "Deploy", tools: ["Vercel", "Vercel Functions", "EAS Build"] },
      { label: "Test", tools: ["Jest", "jest-expo", "WorkOS Emulator"] },
    ],
  },
  {
    slug: "mashle",
    name: "Mashle",
    tagline: "Private word-game nights for a room of up to ten friends.",
    summary:
      "A host opens a password-protected room, picks one of six word games (rare answers, word bridges, Hot & Cold, Herd, Ladder Race or Fake Definitions) and shares the code. Rounds are scored live, with no accounts and no app to install.",
    status: "Live",
    platforms: "Web",
    screenshot: {
      src: "/projects/mashle.jpg",
      alt: "Mashle's landing page: the headline \"Six word games for one room of friends\", a join-a-room form, and a crossword of letter tiles.",
      width: 1600,
      height: 1000,
    },
    repo: "https://github.com/shaker-bot/mashle",
    live: "https://mashle-nu.vercel.app",
    toolGroups: [
      { label: "Build", tools: ["Next.js", "React", "TypeScript"] },
      { label: "Data", tools: ["Postgres", "Drizzle", "Supabase", "GloVe word vectors"] },
      { label: "Security", tools: ["scrypt passwords", "HMAC session tokens", "Rate limiting"] },
      { label: "Deploy", tools: ["Vercel", "Vercel AI Gateway", "Supabase pooler"] },
      { label: "Test", tools: ["Vitest"] },
    ],
  },
  {
    slug: "noidisbo",
    name: "Noidisbo",
    tagline: "Reverse engineering a note-taking app by rebuilding Obsidian's core from scratch.",
    summary:
      "An exploration of how a tool like Obsidian works under the hood, worked out from its behaviour and rebuilt with no shared code. A local-first desktop app over a folder of plain Markdown files, with wikilinks, backlinks, a graph view, live sync with disk, and a live-preview editor that shows raw syntax only around the cursor.",
    status: "Exploration",
    platforms: "macOS desktop",
    screenshot: {
      src: "/projects/noidisbo.jpg",
      alt: "Noidisbo's editor: a Welcome note with wikilinks in live preview, the vault's files on the left, and backlinks and an outline on the right.",
      width: 1600,
      height: 1000,
    },
    repo: "https://github.com/shaker-bot/noidisbo",
    toolGroups: [
      { label: "Build", tools: ["Electron", "React", "TypeScript", "electron-vite"] },
      { label: "Editor", tools: ["CodeMirror 6", "Lezer", "markdown-it"] },
      { label: "Data", tools: ["Plain Markdown files", "chokidar file watching"] },
      { label: "Package", tools: ["electron-builder"] },
    ],
  },
  {
    slug: "blood-boy",
    name: "Blood Boy",
    tagline: "Six small programs written in Blood, a new language that's still pre-alpha.",
    summary:
      "A falling-sand toy compiled to WebAssembly, a dungeon crawler whose floors are proved winnable by a model checker, a pixel canvas everyone paints on together, a system monitor that draws your CPU as a heartbeat, a tiny programming language of its own, and a synth that turns text files into music.",
    status: "Exploration",
    platforms: "Web · Terminal",
    screenshot: {
      src: "/projects/blood-boy.jpg",
      alt: "Platelet, the falling-sand toy: its name in glass tubes of blood with the first letter leaking, above a burning cabin and a pond of plants, with a rack of materials below.",
      width: 1600,
      height: 1000,
    },
    repo: "https://github.com/shaker-bot/blood-boy",
    toolGroups: [
      { label: "Build", tools: ["Blood", "WebAssembly", "JavaScript"] },
      { label: "Data", tools: ["SQLite", "Server-sent events"] },
      { label: "Test", tools: ["blood test", "Blood's verify model checker"] },
    ],
  },
];
