"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import {
  certifications,
  education,
  experiences,
  formatPeriod,
  person,
  skillCategories,
} from "@/lib/content";

/*
  Terminal intro. The page opens on a prompt; the site sits underneath,
  inert, until the visitor runs `open` (or presses the skip button).
  Unlocking is remembered for the tab session, so going to /hobbies and
  back doesn't lock the door again.
*/

export const UNLOCK_KEY = "am-site-unlocked";

type Line =
  | { kind: "out"; text: string; tone?: "muted" | "accent" }
  | { kind: "in"; text: string }
  | { kind: "link"; label: string; href: string };

const SECTIONS = ["experience", "skills", "education", "contact"] as const;

const GREETING: Line[] = [
  { kind: "out", text: `Hello, I'm ${person.name}.` },
  { kind: "out", text: `${person.role} in ${person.base}.`, tone: "muted" },
  { kind: "out", text: "" },
  { kind: "out", text: "Type \"help\" to see the commands, or \"open\" to enter the site." },
];

const HELP: Line[] = [
  { kind: "out", text: "Commands" },
  { kind: "out", text: "  help              this list", tone: "muted" },
  { kind: "out", text: "  about             who I am, in one paragraph", tone: "muted" },
  { kind: "out", text: "  experience        where I've worked", tone: "muted" },
  { kind: "out", text: "  skills            what I work with", tone: "muted" },
  { kind: "out", text: "  education         degrees and certifications", tone: "muted" },
  { kind: "out", text: "  contact           email, LinkedIn, GitHub", tone: "muted" },
  { kind: "out", text: "  resume            link to the PDF résumé", tone: "muted" },
  { kind: "out", text: "  theme             switch light and dark", tone: "muted" },
  { kind: "out", text: "  clear             clear the screen", tone: "muted" },
  { kind: "out", text: "  open [section]    enter the site, optionally at a section", tone: "muted" },
];

const COMMANDS = ["help", "about", "whoami", "experience", "skills", "education", "contact", "resume", "theme", "clear", "open", "enter"];

function shortYear(period: string) {
  const [a, b] = formatPeriod(period).split(" – ");
  const y = (s: string) => (s === "Present" ? "now" : s.split(" ")[1]);
  return `${y(a)}–${y(b)}`.padEnd(11);
}

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [typed, setTyped] = useState(0); // characters of the greeting revealed
  const [value, setValue] = useState("");
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const history = useRef<string[]>([]);
  const historyIndex = useRef(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  const greetingLength = GREETING.reduce((n, l) => n + (l.kind === "out" ? l.text.length + 1 : 0), 0);
  const greetingDone = typed >= greetingLength;

  /* Already unlocked this session: never mount. */
  useEffect(() => {
    if (document.documentElement.hasAttribute("data-skip-intro")) {
      setGone(true);
      return;
    }
    document.getElementById("site")?.setAttribute("inert", "");
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  /* Type the greeting out, unless the visitor prefers reduced motion. */
  useEffect(() => {
    if (gone || greetingDone) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(greetingLength);
      return;
    }
    const t = window.setTimeout(() => setTyped((n) => n + 1), typed === 0 ? 350 : 22);
    return () => window.clearTimeout(t);
  }, [typed, gone, greetingDone, greetingLength]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, typed]);

  const unlock = useCallback((section?: string) => {
    try {
      sessionStorage.setItem(UNLOCK_KEY, "1");
    } catch {
      /* storage can be blocked; the unlock still works for this view */
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setLeaving(true);
    const site = document.getElementById("site");
    site?.removeAttribute("inert");
    document.documentElement.setAttribute("data-unlocked", "");
    window.setTimeout(
      () => {
        setGone(true);
        const target = section ? document.getElementById(section) : null;
        if (target) target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
        else window.scrollTo({ top: 0 });
        (document.getElementById(section ? `${section}-heading` : "hero-heading") as HTMLElement | null)?.focus({ preventScroll: true });
      },
      reduce ? 0 : 650
    );
  }, []);

  const run = (raw: string) => {
    const input = raw.trim();
    const [cmd = "", ...args] = input.toLowerCase().split(/\s+/);
    const echo: Line = { kind: "in", text: input };
    let out: Line[] = [];

    switch (cmd) {
      case "":
        out = [];
        break;
      case "help":
      case "?":
        out = HELP;
        break;
      case "about":
      case "whoami":
        out = [{ kind: "out", text: person.bio }];
        break;
      case "experience":
        out = [
          ...experiences.map<Line>((e) => ({
            kind: "out",
            text: `${shortYear(e.period)}${e.company}, ${e.team}`,
          })),
          { kind: "out", text: "Type \"open experience\" to read the full entries.", tone: "muted" },
        ];
        break;
      case "skills":
        out = skillCategories.map<Line>((c) => ({
          kind: "out",
          text: `${c.title.padEnd(17)}${c.skills.join(", ")}`,
        }));
        break;
      case "education":
        out = [
          ...education.map<Line>((e) => ({ kind: "out", text: `${e.degree}, ${e.institution}` })),
          ...certifications.map<Line>((c) => ({ kind: "out", text: `${c.issuer} ${c.name}`, tone: "muted" })),
        ];
        break;
      case "contact":
        out = [
          { kind: "link", label: person.email, href: `mailto:${person.email}` },
          { kind: "link", label: "linkedin.com/in/mathewsabhishek", href: person.linkedin },
          { kind: "link", label: "github.com/shaker-bot", href: person.github },
        ];
        break;
      case "resume":
      case "cv":
        out = [{ kind: "link", label: "Résumé (PDF, opens in a new tab)", href: person.resume }];
        break;
      case "theme": {
        const next = resolvedTheme === "dark" ? "light" : "dark";
        setTheme(next);
        out = [{ kind: "out", text: `Switched to ${next}.`, tone: "muted" }];
        break;
      }
      case "clear":
        setLines([]);
        setValue("");
        return;
      case "open":
      case "enter":
      case "start":
      case "unlock":
      case "exit": {
        const section = args[0];
        if (section && !(SECTIONS as readonly string[]).includes(section)) {
          out = [{ kind: "out", text: `No section called ${section}. Try ${SECTIONS.join(", ")}.`, tone: "muted" }];
          break;
        }
        setLines((l) => [...l, echo, { kind: "out", text: "Opening the site…", tone: "accent" }]);
        setValue("");
        unlock(section);
        return;
      }
      default:
        out = [{ kind: "out", text: `command not found: ${cmd}. Type \"help\" to see the commands.`, tone: "muted" }];
    }
    setLines((l) => [...l, echo, ...out]);
    setValue("");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!greetingDone) setTyped(greetingLength);
    if (e.key === "Enter") {
      e.preventDefault();
      if (value.trim()) history.current.unshift(value.trim());
      historyIndex.current = -1;
      run(value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const i = Math.min(historyIndex.current + 1, history.current.length - 1);
      if (i >= 0) {
        historyIndex.current = i;
        setValue(history.current[i]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = historyIndex.current - 1;
      historyIndex.current = Math.max(i, -1);
      setValue(i >= 0 ? history.current[i] : "");
    } else if (e.key === "Tab" && value.trim()) {
      const match = COMMANDS.find((c) => c.startsWith(value.trim().toLowerCase()));
      if (match) {
        e.preventDefault();
        setValue(match);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  if (gone) return null;

  /* Reveal the greeting character by character. */
  let budget = typed;
  const greeting = GREETING.map((l) => {
    if (l.kind !== "out") return l;
    const shown = l.text.slice(0, Math.max(0, budget));
    budget -= l.text.length + 1;
    return { ...l, text: shown };
  });

  const toneClass = (tone?: string) =>
    tone === "muted" ? "text-[color:var(--muted)]" : tone === "accent" ? "text-[color:var(--accent)]" : "";

  return (
    <section
      data-terminal
      aria-label="Terminal intro"
      className={`fixed inset-0 z-50 flex flex-col bg-[color:var(--background)] transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
        leaving ? "opacity-0 -translate-y-6 pointer-events-none" : "opacity-100"
      }`}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a,button")) return;
        inputRef.current?.focus({ preventScroll: true });
      }}
    >
      <div className="page-x flex items-center justify-between gap-4 py-5 text-[0.95rem]">
        <span className="display text-[1.15rem]">{person.name}</span>
        <button
          type="button"
          onClick={() => unlock()}
          className="link min-h-[44px] px-1 text-[color:var(--muted)]"
        >
          Skip intro
        </button>
      </div>

      <div ref={scrollRef} className="terminal page-x flex-1 overflow-y-auto pb-10">
        <div className="mx-auto w-full max-w-[72ch] pt-[min(14vh,8rem)]" role="log" aria-live="polite">
          {greeting.map((l, i) =>
            l.kind === "out" ? (
              <p key={`g${i}`} className={`whitespace-pre-wrap min-h-[1.65em] ${toneClass(l.tone)} ${i === 0 ? "text-[1.35em] font-medium" : ""}`}>
                {l.text}
              </p>
            ) : null
          )}

          {lines.map((l, i) =>
            l.kind === "in" ? (
              <p key={i} className="mt-4 whitespace-pre-wrap">
                <span className="text-[color:var(--accent)]">visitor ~ </span>
                {l.text}
              </p>
            ) : l.kind === "link" ? (
              <p key={i}>
                <a
                  href={l.href}
                  className="link"
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {l.label}
                </a>
              </p>
            ) : (
              <p key={i} className={`whitespace-pre-wrap ${toneClass(l.tone)}`}>
                {l.text}
              </p>
            )
          )}

          <form
            className={`mt-4 flex items-baseline transition-opacity duration-300 ${greetingDone ? "opacity-100" : "opacity-40"}`}
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="terminal-input" className="text-[color:var(--accent)] shrink-0 whitespace-pre">
              visitor ~{" "}
            </label>
            <input
              id="terminal-input"
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              aria-label="Type a command"
              className="flex-1 min-w-0 bg-transparent outline-none border-0 p-0 text-[color:var(--foreground)] caret-[color:var(--accent)]"
              style={{ font: "inherit" }}
            />
          </form>

          <div className="mt-10 flex flex-wrap items-center gap-3 font-sans text-[0.95rem]">
            <button type="button" className="button button--quiet" onClick={() => run("help")}>
              Show commands
            </button>
            <button type="button" className="button" onClick={() => unlock()}>
              Open the site
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
