/*
  Hobbies shown on /hobbies and in the terminal intro. Entries whose
  titles are still placeholders ("Book Title", "Artist / Album") are
  filtered out of the terminal by isPlaceholder.
*/

export interface HobbyItem {
  title: string;
  subtitle?: string;
  tag?: string;
}

export interface Hobby {
  title: string;
  description: string;
  items: HobbyItem[];
}

export const hobbies: Hobby[] = [
  {
    title: "Video Games",
    description:
      "From RPGs to competitive shooters — always up for a good story or a ranked grind.",
    items: [
      { title: "League of Legends", subtitle: "MOBA · 2009", tag: "Playing" },
      { title: "Valorant",          subtitle: "Tactical FPS · 2020", tag: "Playing" },
      { title: "Absolum",           subtitle: "Roguelite Beat 'em Up · 2025", tag: "Backlog" },
    ],
  },
  {
    title: "TV Shows",
    description:
      "A sucker for a well-written series. Always mid-rewatch of something and mid-watch of three other things.",
    items: [
      { title: "Law & Order: SVU", subtitle: "NBC · 1999",       tag: "Watching" },
      { title: "Young Sherlock",   subtitle: "Prime Video · 2026", tag: "Watching" },
      { title: "Superstore",       subtitle: "NBC · 2015",       tag: "Completed" },
    ],
  },
  {
    title: "Reading",
    description:
      "Fiction, tech, and everything in between. Currently working through a backlog of sci-fi classics.",
    items: [
      { title: "Book Title", subtitle: "Author · Year", tag: "Reading" },
      { title: "Book Title", subtitle: "Author · Year", tag: "Completed" },
      { title: "Book Title", subtitle: "Author · Year", tag: "Queue" },
    ],
  },
  {
    title: "Music",
    description:
      "Listening across genres and occasionally picking up a guitar to make noise.",
    items: [
      { title: "Artist / Album", subtitle: "Genre · Year", tag: "On Repeat" },
      { title: "Artist / Album", subtitle: "Genre · Year", tag: "Favorite" },
      { title: "Artist / Album", subtitle: "Genre · Year", tag: "Discovery" },
    ],
  },
  {
    title: "Side Projects",
    description:
      "Building things for fun — tools, experiments, and the occasional over-engineered solution to a simple problem.",
    items: [
      { title: "Dawa",   subtitle: "Expo · React Native · Vercel", tag: "Active" },
      { title: "Mashle", subtitle: "Next.js · Postgres · Vercel",  tag: "Shipped" },
    ],
  },
];

const PLACEHOLDERS = ["Book Title", "Artist / Album", "Project Name"];
export const isPlaceholder = (item: HobbyItem) => PLACEHOLDERS.includes(item.title);
