"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Music, Code, Gamepad2, Tv, ArrowLeft } from "lucide-react";
import { EASE } from "./Reveal";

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

const LIVE_TAGS = ["Playing", "Watching", "Reading", "On Repeat", "Active"];

const slideVariants = {
  enter: (dir: number) => ({ y: dir > 0 ? 24 : -24, opacity: 0 }),
  center: { y: 0, opacity: 1, transition: { duration: 0.6, ease: EASE } },
  exit: (dir: number) => ({ y: dir > 0 ? -16 : 16, opacity: 0, transition: { duration: 0.25 } }),
};

const listContainer = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const listItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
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
    <section aria-labelledby="hobbies-heading" className="min-h-screen pt-32 sm:pt-36 md:pt-44 pb-24">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="grid grid-cols-12 gap-x-8 gap-y-6 mb-14 md:mb-20 items-end"
        >
          <h1
            id="hobbies-heading"
            className="col-span-12 md:col-span-8 type-display text-[clamp(3rem,8vw,7rem)]"
          >
            Beyond the Code
          </h1>
          <p className="col-span-12 md:col-span-4 text-[1.1rem] text-[color:var(--muted)] max-w-[30ch] md:ml-auto text-pretty">
            A few things I enjoy when I&apos;m not in front of a terminal.
          </p>
        </motion.div>

        <AnimatePresence mode="popLayout" custom={direction}>
          {!selected ? (
            <motion.div key="grid" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit">
              <motion.ul variants={listContainer} initial="hidden" animate="show">
                {hobbies.map((hobby) => {
                  const Icon = hobby.icon;
                  return (
                    <motion.li key={hobby.title} variants={listItem} className="border-t border-[color:var(--rule)] last:border-b">
                      <button
                        onClick={() => openHobby(hobby)}
                        aria-label={`Read more about ${hobby.title}`}
                        className="group w-full grid grid-cols-12 gap-x-8 gap-y-2 py-7 md:py-9 text-left items-baseline"
                      >
                        <span className="col-span-12 md:col-span-5 flex items-center gap-4">
                          <Icon className="w-5 h-5 shrink-0 text-[color:var(--muted)] group-hover:text-[color:var(--accent)] transition-colors" aria-hidden="true" />
                          <span className="type-title text-[clamp(1.75rem,3.2vw,2.6rem)] group-hover:text-[color:var(--accent)] transition-colors">
                            {hobby.title}
                          </span>
                        </span>
                        <span className="col-span-12 md:col-span-6 text-[1.05rem] text-[color:var(--muted)] max-w-[48ch] text-pretty">
                          {hobby.description}
                        </span>
                        <span className="hidden md:block col-span-1 text-right text-[1.3rem]" aria-hidden="true">
                          <span className="nudge">→</span>
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </motion.div>
          ) : (
            <motion.div key={selected.title} custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit">
              <button
                onClick={goBack}
                aria-label="Back to all hobbies"
                className="btn btn-quiet mb-10"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                All hobbies
              </button>

              <div className="grid grid-cols-12 gap-x-8 gap-y-4 pb-10 items-end">
                <h2 className="col-span-12 md:col-span-7 type-display text-[clamp(2.5rem,6vw,5rem)] flex items-center gap-5">
                  <selected.icon className="w-8 h-8 text-[color:var(--accent)]" aria-hidden="true" />
                  {selected.title}
                </h2>
                <p className="col-span-12 md:col-span-5 text-[1.1rem] text-[color:var(--muted)] max-w-[40ch] md:ml-auto text-pretty">
                  {selected.description}
                </p>
              </div>

              <motion.ul variants={listContainer} initial="hidden" animate="show">
                {selected.items.map((item, i) => (
                  <motion.li
                    key={i}
                    variants={listItem}
                    className="grid grid-cols-[1fr,auto] items-baseline gap-6 py-6 border-t border-[color:var(--rule)] last:border-b"
                  >
                    <div className="min-w-0">
                      <p className="type-title text-[1.6rem] truncate">{item.title}</p>
                      {item.subtitle && (
                        <p className="text-[0.98rem] text-[color:var(--muted)] mt-0.5">{item.subtitle}</p>
                      )}
                    </div>
                    {item.tag && (
                      <span
                        className="text-[0.98rem] font-medium whitespace-nowrap inline-flex items-center gap-2"
                        style={{ color: LIVE_TAGS.includes(item.tag) ? "var(--moss)" : "var(--muted)" }}
                      >
                        {LIVE_TAGS.includes(item.tag) && <span className="live-dot" aria-hidden="true" />}
                        {item.tag}
                      </span>
                    )}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
