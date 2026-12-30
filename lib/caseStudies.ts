import { projects, type Project } from "./projects";

/*
  Case studies shown at /projects/<slug>. The copy lives here, apart from
  the markup in components/CaseStudy.tsx, the same way lib/projects.ts
  feeds the Projects page.

  A case study belongs to the project with the same slug. Adding one here
  is all it takes to get its page, its link on the Projects page and its
  entry in the sitemap.
*/

export interface Fact {
  label: string;
  value: string;
}

/** A titled point: a goal, a trade-off, or one of the games. */
export interface Point {
  title: string;
  body: string;
}

export interface Decision {
  title: string;
  /** Paragraphs. */
  body: string[];
  /** Optional numbered walk-through shown under the paragraphs. */
  steps?: Point[];
  /** Files in the project's repository where this decision lives. */
  files?: string[];
}

export interface CaseStudy {
  /** Matches a project's slug in lib/projects.ts. */
  slug: string;
  /** One or two sentences under the title. */
  lede: string;
  facts: Fact[];
  overview: string[];
  /** What the app contains, listed under the overview. */
  parts: { heading: string; items: Point[] };
  goals: Point[];
  decisions: Decision[];
  tradeoffs: Point[];
  shipping: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "mashle",
    lede:
      "Six word games for a room of up to ten friends. No accounts, no app to install and no realtime server: a Next.js app and one Postgres database.",
    facts: [
      { label: "Status", value: "Live" },
      { label: "Built", value: "December 2026" },
      { label: "Players", value: "Up to 10 a room" },
      { label: "Questions", value: "8,000+ across six games" },
    ],
    overview: [
      "Mashle is for a group of friends on a call or around a table. One person hosts: they pick a game, choose six to ten rounds, set a room password and read out a five-character code. Everyone else enters the code, the password and a name, and they're in the lobby.",
      "Each round is timed. Everyone answers on their own screen, the server scores the round, and a reveal shows what everyone said before the next round starts. The highest total after the last round wins.",
    ],
    parts: {
      heading: "The six games",
      items: [
        { title: "Rare answers", body: "Name something that fits the clue. The rarer your answer, the more it's worth." },
        { title: "Word bridges", body: "Find one word that links two or three clue words. The closer the link, the higher the score." },
        { title: "Hot & Cold", body: "Find a secret word in up to twelve guesses, told after each one how warm it is." },
        { title: "Herd", body: "Answer the prompt the way the rest of the room will. Matching answers score." },
        { title: "Ladder Race", body: "Get from one word to another, changing one letter at a time." },
        { title: "Fake Definitions", body: "Invent a believable definition for a strange real word, then spot the real one." },
      ],
    },
    goals: [
      { title: "Nothing to sign up for", body: "A room code, a password and a name are all a player types. It runs in a phone's browser." },
      { title: "Private by default", body: "A room is closed to anyone without its password, and guessing room codes gets nobody anywhere." },
      { title: "Fair to score", body: "Ten people answering the same clue get the same rules, including for typos, plurals and answers nobody listed in advance." },
      { title: "Little to run", body: "No always-on server, no websocket service and no scheduled jobs: serverless functions and a Postgres database." },
    ],
    decisions: [
      {
        title: "Polling once a second, not websockets",
        body: [
          "Every browser asks the server for the room's state about once a second, and every four seconds while its tab is hidden. That is plenty for ten players, and it means there is no websocket service to run.",
          "Nothing runs in the background to end a round, either. The room's row stores when the current phase ends, and the first request to arrive after that moment moves the game on.",
        ],
        steps: [
          { title: "Browser", body: "Asks for the room's state once a second, sending its session token." },
          { title: "Vercel function", body: "Checks the token, and ends the round if its time is up." },
          { title: "Postgres", body: "Holds the room: its phase, when that phase ends, and a version number that goes up with every change." },
          { title: "Browser", body: "Draws the new state. Its countdown is corrected by the server's clock, which comes with every reply, so a phone with the wrong time still shows the right timer." },
        ],
        files: ["components/useRoom.ts", "components/useCountdown.ts", "lib/play.ts"],
      },
      {
        title: "Rooms without accounts",
        body: [
          "A room code is five characters from an alphabet with no 0, O, 1, I or L, so it can be read out loud without mistakes. The room password is hashed with scrypt and checked only on the server. After joining, the browser holds a session token signed with HMAC-SHA256 that names the room and the player and nothing else.",
          "Rejoining with the same name and the room password takes back the same seat, so a refreshed tab or a new device doesn't cost anyone their score.",
          "Eight wrong passwords in ten minutes locks joining for that room, and a room that doesn't exist gives the same error as a wrong password, so codes can't be probed. Every table has row-level security on with no policies, which keeps the data out of Supabase's public web API.",
        ],
        files: ["lib/auth.ts", "lib/rooms.ts", "lib/schema.ts"],
      },
      {
        title: "Scoring by meaning, worked out ahead of time",
        body: [
          "Two of the games score how close a guess is in meaning, which normally needs word vectors at hand. Here Python scripts run over GloVe vectors once and write the results into the question packs: each word-bridge puzzle carries up to 1,500 scored answers, and each Hot & Cold secret carries its 1,000 nearest words in order. At play time, scoring a guess is a lookup.",
          "Vectors alone turned out to be a poor judge of the best answer: for salt, sugar and sand they crowned \u201cflour\u201d. So each puzzle also lists hand-picked links. The first scores 1,000 and is shown after the round, the rest score at least 900, and a word that only the vectors found is capped at 800, so a person's pick always beats the vectors'.",
        ],
        files: ["scripts/build_chainle.py", "scripts/build_hotcold.py", "lib/modes/chainle.ts"],
      },
      {
        title: "A model as a fallback judge, never a dependency",
        body: [
          "In the rare-answers game each clue has a sheet of accepted answers, sorted into six tiers by how rare they are. People still type things nobody listed. On an open-ended clue, an unlisted answer goes to a language model through Vercel AI Gateway, which says whether it fits and which tier it belongs in. Clues with a closed set of answers, such as US states, skip the model.",
          "A verdict is cached by clue and normalized answer, so the same guess isn't judged twice. If the credential is missing, the call times out or the reply isn't valid JSON, scoring falls back to the sheet. Scoring at the end of a round waits at most two seconds for outstanding verdicts, so a slow model can't hold up the room.",
        ],
        files: ["lib/modes/krillion-judge.ts", "lib/modes/krillion.ts"],
      },
      {
        title: "No repeats until every question has been used",
        body: [
          "Starting a game deals its questions from the ones that haven't come up yet. That is tracked per game across the whole site, not per room, so a new room doesn't bring back old questions. When a game runs out, its list clears and starts over.",
          "A Postgres advisory lock is held while the questions are dealt, so two rooms starting at the same moment can't be given the same one.",
        ],
        files: ["lib/deal.ts"],
      },
      {
        title: "Questions live in files, and a merge is a release",
        body: [
          "The questions are plain text and JSON files in the repository, more than 8,000 across the six games. Every production build applies any new database migrations and copies the packs into one table before the new code goes live, so editing a clue and merging it is the whole release. Preview builds skip that step, so a branch can't change the live clues.",
          "A health endpoint says whether the database is connected and how many questions each game has loaded, or names the setup problem without showing any settings. Old rooms need no scheduled job: creating a room first deletes any that have been idle for 24 hours.",
        ],
        files: ["scripts/seed.ts", "lib/packs.ts", "app/api/health/route.ts"],
      },
    ],
    tradeoffs: [
      { title: "A screen can be a second behind", body: "Polling means what a player sees may be up to a second old. With rounds of 30 to 90 seconds, that doesn't change a game." },
      { title: "Abandoned games still use up questions", body: "Questions count as used the moment a game starts, even if the room gives up halfway. The host can reset a game's list from the lobby." },
      { title: "Schema changes ship in two steps", body: "Migrations run during the build while the old code is still serving, so one release can only add tables and columns. Dropping or renaming waits for a later one, once nothing uses the old name." },
    ],
    shipping: [
      "Most of each game's rules are plain functions with no database access, so they are tested directly: judging a guess, scoring a round, grouping answers that mean the same thing. The room and dealing tests run against a real Postgres, and cover wrong passwords, forged tokens, a full room and two games starting at once.",
      "The suite has over a hundred tests, and it checks the content as well as the code: every rare-answers clue needs at least 15 accepted answers, with none listed twice.",
      "Mashle runs on Vercel, with Postgres on Supabase through its connection pooler.",
    ],
  },
];

export function caseStudyFor(slug: string): { study: CaseStudy; project: Project } | undefined {
  const study = caseStudies.find((s) => s.slug === slug);
  const project = projects.find((p) => p.slug === slug);
  return study && project ? { study, project } : undefined;
}

export const hasCaseStudy = (slug: string) => caseStudies.some((s) => s.slug === slug);

export const caseStudyPath = (slug: string) => `/projects/${slug}`;
