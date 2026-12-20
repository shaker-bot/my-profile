"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  certifications,
  education,
  experiences,
  person,
  prettyPeriod,
  skillGroups,
} from "@/lib/profile";
import { useSiteLock } from "./SiteLock";

/*
  A small shell in the browser. The "gate" variant fills the first
  screen and unlocks the site; the "inline" variant sits in the hero
  afterwards and keeps working (its commands scroll the page). Both
  share a layoutId, so the window visibly docks into the hero.
*/

type Entry = { id: number; cmd?: string; out: React.ReactNode };

const COMMANDS: { name: string; about: string }[] = [
  { name: "help", about: "list these commands" },
  { name: "whoami", about: "who you're talking to" },
  { name: "about", about: "the short version" },
  { name: "experience", about: "where I've worked" },
  { name: "skills", about: "what I work with" },
  { name: "education", about: "degrees and certifications" },
  { name: "contact", about: "how to reach me" },
  { name: "resume", about: "open the résumé PDF" },
  { name: "theme", about: "switch light / dark" },
  { name: "clear", about: "clear the screen" },
  { name: "unlock", about: "enter the site" },
];

const ALIASES: Record<string, string> = {
  "?": "help",
  work: "experience",
  jobs: "experience",
  cv: "resume",
  email: "contact",
  enter: "unlock",
  start: "unlock",
  exit: "unlock",
  open: "unlock",
  ls: "ls",
};

const SECTION_FOR: Record<string, string> = {
  experience: "experience",
  skills: "skills",
  education: "education",
  contact: "contact",
  about: "about",
};

const WELCOME = [
  `Hello, and welcome. I'm ${person.first}.`,
  "This is my résumé, served from a tiny shell.",
];

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="link-static text-[color:var(--foreground)]"
    >
      {children}
    </a>
  );
}

function Cmd({ children }: { children: React.ReactNode }) {
  return <strong className="text-[color:var(--accent)] font-medium">{children}</strong>;
}

export default function Terminal({ variant }: { variant: "gate" | "inline" }) {
  const gate = variant === "gate";
  const reduce = useReducedMotion();
  const { unlock, lock, arrivedUnlocked } = useSiteLock();
  const { resolvedTheme, setTheme } = useTheme();

  const [typed, setTyped] = useState(() => (gate ? 0 : Infinity));
  const welcomeText = WELCOME.join("\n");
  const welcomeDone = typed >= welcomeText.length;

  const [entries, setEntries] = useState<Entry[]>(() =>
    gate
      ? []
      : [
          {
            id: 0,
            cmd: arrivedUnlocked ? "whoami" : "unlock",
            out: arrivedUnlocked ? (
              <>
                <strong>{person.name}</strong> — {person.role.toLowerCase()}, {person.base}.
              </>
            ) : (
              <>Unlocked. Welcome in — type <Cmd>&quot;help&quot;</Cmd> any time.</>
            ),
          },
        ]
  );
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [busy, setBusy] = useState(false);
  const history = useRef<string[]>([]);
  const historyIdx = useRef(-1);
  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  /* Type the welcome out, ~28ms a character. Any key finishes it. */
  useEffect(() => {
    if (!gate || welcomeDone) return;
    if (reduce) {
      setTyped(welcomeText.length);
      return;
    }
    const t = setTimeout(() => setTyped((n) => n + 1), typed === 0 ? 450 : 26);
    return () => clearTimeout(t);
  }, [gate, typed, welcomeDone, welcomeText.length, reduce]);

  useEffect(() => {
    if (gate) inputRef.current?.focus({ preventScroll: true });
  }, [gate]);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries, typed]);

  const push = useCallback((cmd: string | undefined, out: React.ReactNode) => {
    setEntries((e) => [...e, { id: nextId.current++, cmd, out }]);
  }, []);

  const jump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const run = (raw: string) => {
    const input = raw.trim();
    if (!input) {
      push("", null);
      return;
    }
    history.current.unshift(input);
    historyIdx.current = -1;
    const [head, ...rest] = input.split(/\s+/);
    const name = ALIASES[head.toLowerCase()] ?? head.toLowerCase();
    const arg = rest.join(" ");

    switch (name) {
      case "help":
        push(
          input,
          <>
            {COMMANDS.map((c) => (
              <Fragment key={c.name}>
                <Cmd>{c.name.padEnd(12, " ")}</Cmd>
                {c.about}
                {"\n"}
              </Fragment>
            ))}
            {gate ? (
              <>Tip: <Cmd>tab</Cmd> completes, <Cmd>↑</Cmd> recalls.</>
            ) : (
              <><Cmd>{"lock".padEnd(12, " ")}</Cmd>replay the intro</>
            )}
          </>
        );
        break;
      case "whoami":
        push(
          input,
          <>
            <strong>{person.name}</strong> — {person.role.toLowerCase()}, based in {person.base}.
          </>
        );
        break;
      case "about":
        push(input, person.summary);
        break;
      case "experience":
        push(
          input,
          <>
            {experiences.map((r, i) => (
              <Fragment key={i}>
                <strong>{r.company}</strong> · {r.focus} · {prettyPeriod(r.period)}
                {"\n"}
              </Fragment>
            ))}
            {gate ? <>The full story is inside — type <Cmd>&quot;unlock&quot;</Cmd>.</> : "Scrolling there…"}
          </>
        );
        break;
      case "skills":
        push(
          input,
          <>
            {skillGroups.map((g) => (
              <Fragment key={g.title}>
                <strong>{g.title.padEnd(16, " ")}</strong>
                {g.skills.join(", ")}
                {"\n"}
              </Fragment>
            ))}
          </>
        );
        break;
      case "education":
        push(
          input,
          <>
            {education.map((e) => (
              <Fragment key={e.degree}>
                <strong>{e.degree}</strong>, {e.institution}
                {"\n"}
              </Fragment>
            ))}
            {certifications.map((c) => (
              <Fragment key={c.name}>
                {c.issuer} {c.name}
                {"\n"}
              </Fragment>
            ))}
          </>
        );
        break;
      case "contact":
        push(
          input,
          <>
            email     <Ext href={`mailto:${person.email}`}>{person.email}</Ext>
            {"\n"}linkedin  <Ext href={person.linkedin}>/in/mathewsabhishek</Ext>
            {"\n"}github    <Ext href={person.github}>/shaker-bot</Ext>
          </>
        );
        break;
      case "resume":
        push(input, <>Opening the résumé in a new tab…</>);
        window.open(person.resume, "_blank", "noopener,noreferrer");
        break;
      case "theme": {
        const want = arg === "light" || arg === "dark" ? arg : resolvedTheme === "dark" ? "light" : "dark";
        setTheme(want);
        push(input, <>Theme set to {want}.</>);
        break;
      }
      case "ls":
        push(input, "about/  experience/  skills/  education/  contact/  hobbies/");
        break;
      case "date":
        push(input, new Date().toString());
        break;
      case "echo":
        push(input, arg);
        break;
      case "sudo":
        push(input, "Nice try. You already have all the access you need.");
        break;
      case "hello":
      case "hi":
        push(input, 'Hi! Type "help" to see what you can do.');
        break;
      case "clear":
        setEntries([]);
        break;
      case "lock":
        if (gate) push(input, 'Already locked. Type "unlock" to come in.');
        else lock();
        break;
      case "unlock":
        if (!gate) {
          push(input, "You're already in.");
          break;
        }
        push(
          input,
          <>
            Unlocking<span className="text-[color:var(--moss)]"> ✓</span>
          </>
        );
        setBusy(true);
        setTimeout(unlock, reduce ? 0 : 520);
        break;
      default:
        push(
          input,
          <>
            command not found: {head}. Type <Cmd>&quot;help&quot;</Cmd> to see what&apos;s here.
          </>
        );
    }

    if (!gate && SECTION_FOR[name]) setTimeout(() => jump(SECTION_FOR[name]), 250);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!welcomeDone) setTyped(welcomeText.length);
    if (e.key === "Enter") {
      e.preventDefault();
      if (busy) return;
      run(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const i = Math.min(historyIdx.current + 1, history.current.length - 1);
      if (i >= 0) {
        historyIdx.current = i;
        setValue(history.current[i]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = historyIdx.current - 1;
      historyIdx.current = Math.max(i, -1);
      setValue(i >= 0 ? history.current[i] : "");
    } else if (e.key === "Tab") {
      const v = value.toLowerCase();
      if (!v) return;
      const hit = COMMANDS.find((c) => c.name.startsWith(v));
      if (hit) {
        e.preventDefault();
        setValue(hit.name);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  };

  const quick = gate ? ["help", "whoami", "unlock"] : ["help", "experience", "contact"];

  return (
    <div className={gate ? "w-full" : "w-full"}>
      <motion.div
        layoutId="terminal-window"
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="term relative text-left"
        style={{ borderRadius: 16 }}
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
      >
        <div className="term-bar" aria-hidden="true">
          <span className="term-dots">
            <span />
            <span />
            <span />
          </span>
          <span className="mono">guest@mathews: ~</span>
        </div>

        <div
          ref={bodyRef}
          className={`term-body relative overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 ${
            gate ? "h-[min(22rem,48svh)]" : "h-[13.5rem]"
          }`}
          role="log"
          aria-live="polite"
          aria-label="Terminal output"
        >
          {gate && (
            <p className="term-cmd whitespace-pre-wrap">
              {welcomeText.slice(0, typed)}
              {!welcomeDone && <span className="caret ml-0.5" aria-hidden="true" />}
            </p>
          )}
          {gate && welcomeDone && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="term-out mt-3"
            >
              Type <Cmd>&quot;help&quot;</Cmd> to see what you can do here, or{" "}
              <Cmd>&quot;unlock&quot;</Cmd> to step inside.
            </motion.p>
          )}

          {entries.map((e) => (
            <div key={e.id} className="mt-3 first:mt-0">
              {e.cmd !== undefined && (
                <p>
                  <span className="term-prompt" aria-hidden="true">
                    ${" "}
                  </span>
                  <span className="term-cmd">{e.cmd}</span>
                </p>
              )}
              {e.out !== null && <p className="term-out">{e.out}</p>}
            </div>
          ))}

          {/* Live prompt */}
          {welcomeDone && (
            <p className="mt-3 relative">
              <span className="term-prompt" aria-hidden="true">
                ${" "}
              </span>
              <span className="term-cmd whitespace-pre">{value}</span>
              <span
                className="caret"
                aria-hidden="true"
                style={{ opacity: focused || gate ? undefined : 0.35 }}
              />
            </p>
          )}
          <label className="sr-only" htmlFor={`term-input-${variant}`}>
            Type a terminal command
          </label>
          <input
            id={`term-input-${variant}`}
            ref={inputRef}
            className="term-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            disabled={busy}
          />
        </div>
      </motion.div>

      <div
        className={`mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.95rem] ${
          gate ? "justify-center" : ""
        }`}
      >
        <span className="text-[color:var(--muted)]">Try</span>
        {quick.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => {
              if (!welcomeDone) setTyped(welcomeText.length);
              run(q);
              inputRef.current?.focus({ preventScroll: true });
            }}
            className="mono link text-[color:var(--foreground)] hover:text-[color:var(--accent)] min-h-[32px]"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
