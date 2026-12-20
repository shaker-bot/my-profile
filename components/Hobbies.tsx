"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Music, Code, Gamepad2, Tv, ArrowLeft } from "lucide-react";

interface HobbyItem {
  title: string;
  subtitle?: string;
  tag?: string;
}

interface Hobby {
  icon: React.ElementType;
  title: string;
  description: string;
  items: HobbyItem[];
}

const hobbies: Hobby[] = [
  {
    icon: Gamepad2,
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
    icon: Tv,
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
    icon: BookOpen,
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
    icon: Music,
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
    icon: Code,
    title: "Side Projects",
    description:
      "Building things for fun — tools, experiments, and the occasional over-engineered solution to a simple problem.",
    items: [
      { title: "Project Name", subtitle: "Tech Stack", tag: "Active" },
      { title: "Project Name", subtitle: "Tech Stack", tag: "Shipped" },
      { title: "Project Name", subtitle: "Tech Stack", tag: "Paused" },
    ],
  },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 32 : -32, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.35, ease: "easeOut" } },
  exit: (dir: number) => ({ x: dir > 0 ? -32 : 32, opacity: 0, transition: { duration: 0.2, ease: "easeIn" } }),
};

export default function Hobbies() {
  const [selected, setSelected] = useState<Hobby | null>(null);
  const [direction, setDirection] = useState(1);

  const openHobby = (hobby: Hobby) => {
    setDirection(1);
    setSelected(hobby);
  };
  const goBack = () => {
    setDirection(-1);
    setSelected(null);
  };

  return (
    <section aria-labelledby="hobbies-heading" className="page-x pt-[clamp(2.5rem,7vw,7rem)] pb-[clamp(4rem,9vw,9rem)] min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--space)] gap-y-6 items-end mb-[clamp(2.5rem,6vw,6rem)]">
        <h1 id="hobbies-heading" className="lg:col-span-8 text-[clamp(2.75rem,7vw,7.5rem)] tracking-[-0.03em]">
          Beyond the code
        </h1>
        <p className="lg:col-span-4 max-w-[34ch] text-[1.125rem] text-[color:var(--muted)]">
          A few things I enjoy when I&apos;m not in front of a terminal.
        </p>
      </div>

      <div className="relative">
        <AnimatePresence mode="popLayout" custom={direction}>
          {!selected ? (
            <motion.ul key="list" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit">
              {hobbies.map((hobby) => {
                const Icon = hobby.icon;
                return (
                  <li key={hobby.title} className="border-t border-[color:var(--rule)] last:border-b">
                    <button
                      onClick={() => openHobby(hobby)}
                      aria-label={`Read more about ${hobby.title}`}
                      className="group grid w-full grid-cols-1 md:grid-cols-12 gap-x-[var(--space)] gap-y-2 py-7 sm:py-9 text-left items-baseline"
                    >
                      <span className="md:col-span-5 flex items-center gap-4">
                        <Icon className="h-5 w-5 shrink-0 text-[color:var(--muted)] group-hover:text-[color:var(--accent)] transition-colors" aria-hidden="true" />
                        <h3 className="text-[clamp(1.75rem,3.2vw,3rem)] tracking-[-0.02em] group-hover:text-[color:var(--accent)] transition-colors">
                          {hobby.title}
                        </h3>
                      </span>
                      <span className="md:col-span-6 text-[color:var(--muted)] max-w-[52ch]">{hobby.description}</span>
                      <span className="md:col-span-1 md:text-right text-[color:var(--muted)] group-hover:text-[color:var(--accent)] transition-transform group-hover:translate-x-1" aria-hidden="true">
                        →
                      </span>
                    </button>
                  </li>
                );
              })}
            </motion.ul>
          ) : (
            <motion.div key={selected.title} custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit">
              <button
                onClick={goBack}
                aria-label="Back to all hobbies"
                className="group inline-flex items-center gap-2 min-h-[44px] text-[color:var(--muted)] hover:text-[color:var(--foreground)] transition-colors"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                All hobbies
              </button>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--space)] gap-y-4 items-end pb-8">
                <h2 className="lg:col-span-8 text-[clamp(2.25rem,5vw,5rem)] tracking-[-0.025em]">{selected.title}</h2>
                <p className="lg:col-span-4 max-w-[34ch] text-[color:var(--muted)]">{selected.description}</p>
              </div>

              <ul>
                {selected.items.map((hobbyItem, i) => (
                  <li
                    key={i}
                    className="grid grid-cols-[1fr_auto] items-baseline gap-6 py-5 border-t border-[color:var(--rule)] last:border-b"
                  >
                    <div className="min-w-0">
                      <p className="display text-[clamp(1.25rem,2vw,1.75rem)] truncate">{hobbyItem.title}</p>
                      {hobbyItem.subtitle && <p className="text-[0.95rem] text-[color:var(--muted)] mt-0.5">{hobbyItem.subtitle}</p>}
                    </div>
                    {hobbyItem.tag && <span className="text-[0.95rem] text-[color:var(--accent)] whitespace-nowrap">{hobbyItem.tag}</span>}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
