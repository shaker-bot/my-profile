"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { useTheme } from "next-themes";

/*
  The site opens as a terminal session. A visitor reads a hello, types
  `help` to see what this terminal can do; `unlock` (or any section
  name) opens the rest of the page beneath it. Clicking a command in the
  help list does the
  same once they've read the list.

  The unlocked state lasts for the browser session, so coming back from
  another page doesn't ask again. Without script the gate never closes
  (see the <noscript> rule in the layout).
*/

export const RESUME_URL =
  "https://4y8e8soqjtsaruy1.public.blob.vercel-storage.com/AbhishekM_Resume_03132026.pdf";

const STORAGE_KEY = "am-terminal-unlocked";
const HELLO = "hello.";

type Line = { id: number; kind: "in" | "out"; body: ReactNode };

type CommandSpec = { name: string; help: string };

const COMMANDS: CommandSpec[] = [
  { name: "help",       help: "show this list" },
  { name: "whoami",     help: "who runs this terminal" },
  { name: "ls",         help: "list what's on the site" },
  { name: "experience", help: "jump to work history" },
  { name: "skills",     help: "jump to skills" },
  { name: "education",  help: "jump to degrees and certifications" },
  { name: "hobbies",    help: "open the hobbies page" },
  { name: "contact",    help: "print email and profiles" },
  { name: "resume",     help: "open the resume (PDF)" },
  { name: "theme",      help: "switch between light and dark" },
  { name: "clear",      help: "clear the screen" },
  { name: "unlock",     help: "open the full site" },
];

const SECTIONS = ["experience", "skills", "education"] as const;
const UNLOCK_WORDS = ["unlock", "enter", "start", "open", "exit", "cd ~"];

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  el?.scrollIntoView?.({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
}

export default function TerminalGate({ children }: { children: ReactNode }) {
  const [locked, setLocked] = useState(true);
  const [booted, setBooted] = useState(false);
  const [typed, setTyped] = useState("");
  const [lastLogin, setLastLogin] = useState("");
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number | null>(null);
  const { theme, setTheme } = useTheme();

  const idRef = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  const push = useCallback((kind: Line["kind"], body: ReactNode) => {
    idRef.current += 1;
    const id = idRef.current;
    setLines((prev) => [...prev, { id, kind, body }]);
  }, []);

  /* ── Boot: restore an earlier unlock, then type the hello ── */
  useEffect(() => {
    const now = new Date();
    setLastLogin(
      now.toLocaleString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
    );

    let wasUnlocked = false;
    try {
      wasUnlocked = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      /* storage blocked: stay locked */
    }
    const hash = window.location.hash.slice(1);
    if (wasUnlocked || hash) {
      setLocked(false);
      setTyped(HELLO);
      setBooted(true);
      if (hash) requestAnimationFrame(() => scrollToId(hash));
      return;
    }

    if (prefersReducedMotion()) {
      setTyped(HELLO);
      setBooted(true);
      return;
    }

    let i = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const step = () => {
      i += 1;
      setTyped(HELLO.slice(0, i));
      if (i < HELLO.length) timers.push(setTimeout(step, 90));
      else timers.push(setTimeout(() => setBooted(true), 260));
    };
    timers.push(setTimeout(step, 380));
    return () => timers.forEach(clearTimeout);
  }, []);

  /* Focus the prompt once the hello is up — on devices with a mouse,
     so phones don't throw a keyboard over the screen. */
  useEffect(() => {
    if (!booted || !locked) return;
    const fine =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: fine)").matches;
    if (fine) inputRef.current?.focus({ preventScroll: true });
  }, [booted, locked]);

  /* Keep the newest output in view inside the log. */
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const unlock = useCallback((target: string = "hero") => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
    setLocked(false);
    inputRef.current?.blur();
    // Two frames: one for React to render the site, one for layout.
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(target)));
  }, []);

  const Cmd = ({ name, label }: { name: string; label?: string }) => (
    <button type="button" className="term-cmd" onClick={() => run(name)}>
      {label ?? name}
    </button>
  );

  function run(raw: string) {
    const input = raw.trim();
    const cmd = input.toLowerCase();
    push("in", input);
    if (input) setHistory((h) => [...h.filter((x) => x !== input), input]);
    setHistoryIdx(null);
    setValue("");

    if (!cmd) return;

    if (cmd === "help" || cmd === "?" || cmd === "man") {
      push(
        "out",
        <div>
          <div className="text-[color:var(--muted)]">Commands you can run here:</div>
          <ul className="mt-1 grid gap-x-6 sm:grid-cols-[auto,1fr]">
            {COMMANDS.map((c) => (
              <li key={c.name} className="contents">
                <span><Cmd name={c.name} /></span>
                <span className="text-[color:var(--muted)] mb-1 sm:mb-0">{c.help}</span>
              </li>
            ))}
          </ul>
          <div className="mt-1 text-[color:var(--muted)]">
            Tab completes a command. ↑ and ↓ walk your history.
          </div>
        </div>
      );
      return;
    }

    if (cmd === "whoami") {
      push(
        "out",
        <div>
          Abhishek Mathews. Senior software engineer with 8+ years in cloud
          infrastructure, DevOps, identity and full-stack work. Currently on
          platform identity at Alarm.com, based in McLean, VA.
        </div>
      );
      return;
    }

    if (cmd === "ls" || cmd === "ls -la" || cmd === "ls -l") {
      push(
        "out",
        <div className="flex flex-wrap gap-x-6">
          <Cmd name="experience" label="experience/" />
          <Cmd name="skills" label="skills/" />
          <Cmd name="education" label="education/" />
          <Cmd name="hobbies" label="hobbies/" />
          <Cmd name="resume" label="resume.pdf" />
          <Cmd name="contact" label="contact.txt" />
        </div>
      );
      return;
    }

    const section = SECTIONS.find(
      (s) => cmd === s || cmd === `cd ${s}` || cmd === `cat ${s}` || cmd === `cd ${s}/`
    );
    if (section) {
      push("out", <div>Opening {section}…</div>);
      unlock(section);
      return;
    }

    if (cmd === "hobbies" || cmd === "cd hobbies" || cmd === "cd hobbies/") {
      push("out", <div>Opening /hobbies…</div>);
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* ignore */
      }
      window.location.assign("/hobbies");
      return;
    }

    if (cmd === "contact" || cmd === "cat contact.txt") {
      push(
        "out",
        <div className="grid gap-x-6 sm:grid-cols-[auto,1fr]">
          <span className="text-[color:var(--muted)]">email</span>
          <a className="link-underline" href="mailto:abhishekd.mathews@gmail.com">
            abhishekd.mathews@gmail.com
          </a>
          <span className="text-[color:var(--muted)]">linkedin</span>
          <a className="link-underline" href="https://linkedin.com/in/mathewsabhishek" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/mathewsabhishek
          </a>
          <span className="text-[color:var(--muted)]">github</span>
          <a className="link-underline" href="https://github.com/shaker-bot" target="_blank" rel="noopener noreferrer">
            github.com/shaker-bot
          </a>
        </div>
      );
      return;
    }

    if (cmd === "resume" || cmd === "open resume.pdf" || cmd === "resume.pdf") {
      const win = window.open(RESUME_URL, "_blank", "noopener,noreferrer");
      push(
        "out",
        <div>
          {win ? "Opened the resume in a new tab. " : "Your browser blocked the new tab. "}
          <a className="link-underline" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            Open resume (PDF)
          </a>
        </div>
      );
      return;
    }

    if (cmd.startsWith("theme")) {
      const arg = cmd.split(/\s+/)[1];
      const next = arg === "light" || arg === "dark" ? arg : theme === "dark" ? "light" : "dark";
      setTheme(next);
      push("out", <div>Theme set to {next}.</div>);
      return;
    }

    if (cmd === "clear" || cmd === "cls") {
      setLines([]);
      return;
    }

    if (UNLOCK_WORDS.includes(cmd)) {
      push(
        "out",
        <div>
          <span className="text-[color:var(--accent)]">Access granted.</span>{" "}
          {locked ? "Opening the site below." : "The site is already open below."}
        </div>
      );
      unlock("hero");
      return;
    }

    if (cmd.startsWith("sudo")) {
      push("out", <div>guest is not in the sudoers file. This incident will be reported.</div>);
      return;
    }

    if (cmd === "echo" || cmd.startsWith("echo ")) {
      push("out", <div>{input.slice(5)}</div>);
      return;
    }

    push(
      "out",
      <div>
        command not found: {input.split(/\s+/)[0]}. Type &quot;<Cmd name="help" />&quot; to see the list.
      </div>
    );
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      run(value);
    } else if (e.key === "ArrowUp") {
      if (!history.length) return;
      e.preventDefault();
      const idx = historyIdx === null ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(idx);
      setValue(history[idx]);
    } else if (e.key === "ArrowDown") {
      if (historyIdx === null) return;
      e.preventDefault();
      const idx = historyIdx + 1;
      if (idx >= history.length) {
        setHistoryIdx(null);
        setValue("");
      } else {
        setHistoryIdx(idx);
        setValue(history[idx]);
      }
    } else if (e.key === "Tab") {
      const v = value.trim().toLowerCase();
      if (!v) return;
      const matches = COMMANDS.map((c) => c.name).filter((n) => n.startsWith(v));
      e.preventDefault();
      if (matches.length === 1) setValue(matches[0]);
      else if (matches.length > 1) push("out", <div>{matches.join("   ")}</div>);
    } else if (e.key.toLowerCase() === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  }

  return (
    <div data-locked={locked ? "true" : "false"}>
      <section
        id="terminal"
        aria-label="Terminal"
        className={`relative flex flex-col px-5 sm:px-6 md:px-10 ${
          locked ? "min-h-[100svh]" : "pt-20 pb-16"
        }`}
        onClick={(e) => {
          // Clicking anywhere in the session focuses the prompt,
          // unless the click landed on a link or command.
          const t = e.target as HTMLElement;
          if (!t.closest("a,button") && !window.getSelection()?.toString()) {
            inputRef.current?.focus({ preventScroll: true });
          }
        }}
      >
        <div className="mx-auto w-full max-w-7xl flex flex-col flex-1">
          {/* Window bar */}
          <div className="term flex items-center justify-between gap-4 py-4 border-b-2 border-[color:var(--border)]">
            <span className="text-[color:var(--muted)] truncate">
              guest@<span className="hidden sm:inline">abhishek-mathews</span><span className="sm:hidden">am</span>: ~
            </span>
            {locked ? (
              /* A quiet way out for phones and screen readers. Visible on
                 small screens; on desktop it appears when focused. */
              <button
                type="button"
                onClick={() => unlock("hero")}
                className="shrink-0 underline underline-offset-4 decoration-1 text-[color:var(--muted)] hover:text-[color:var(--accent)] min-h-[44px] sm:sr-only sm:focus-visible:not-sr-only"
              >
                skip intro
              </button>
            ) : (
              <span className="flex items-center gap-2 text-[color:var(--muted)]">
                <span className="status-dot" aria-hidden="true" /> unlocked
              </span>
            )}
          </div>

          <div className={`flex-1 flex flex-col ${locked && lines.length === 0 ? "justify-center py-10 sm:py-14" : "pt-8"}`}>
            <p className="term text-[color:var(--muted)]" aria-hidden={!lastLogin}>
              {lastLogin ? `Last login: ${lastLogin} on ttys001` : "\u00a0"}
            </p>

            {/* The hello — the one thing to read first */}
            <p
              className={`type-display mt-4 transition-[font-size] duration-200 text-[color:var(--foreground)] ${
                locked && lines.length === 0
                  ? "text-[clamp(4.5rem,19vw,17rem)]"
                  : "text-[clamp(3rem,10vw,7.5rem)]"
              }`}
            >
              {typed.replace(/\.$/, "")}
              {typed.endsWith(".") ? (
                <span className="text-[color:var(--accent)]">.</span>
              ) : (
                <span aria-hidden="true" className="caret" style={{ height: "0.8em", width: "0.45em", verticalAlign: "baseline" }} />
              )}
            </p>

            <div
              className={`term mt-8 max-w-3xl transition-opacity duration-300 ${
                booted ? "opacity-100" : "opacity-0"
              }`}
            >
              <p className="text-[1.08em] text-pretty">
                I&apos;m Abhishek Mathews, a senior software engineer who builds
                cloud platforms and identity systems.
              </p>
              <p className="mt-2 text-[color:var(--muted)]">
                Type &quot;help&quot; to see the commands.
              </p>

              {/* Session log */}
              <div
                ref={logRef}
                role="log"
                aria-live="polite"
                aria-label="Terminal output"
                className={`mt-6 overflow-y-auto max-h-[58svh]`}
              >
                {lines.map((line) =>
                  line.kind === "in" ? (
                    <div key={line.id} className="term-line mt-3 first:mt-0">
                      <span className="text-[color:var(--accent)]" aria-hidden="true">$ </span>
                      <span className="sr-only">You ran: </span>
                      {line.body}
                    </div>
                  ) : (
                    <div key={line.id} className="term-line">
                      {line.body}
                    </div>
                  )
                )}
              </div>

              {/* Prompt */}
              <label className="mt-3 flex items-baseline gap-2">
                <span className="text-[color:var(--accent)]" aria-hidden="true">$</span>
                <span className="relative flex-1 min-w-0">
                  <input
                    ref={inputRef}
                    value={value}
                    onChange={(e) => {
                      setValue(e.target.value);
                      setHistoryIdx(null);
                    }}
                    onKeyDown={onKeyDown}
                    aria-label="Type a command"
                    className="term-input"
                    autoComplete="off"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="go"
                  />
                  {/* Block cursor drawn after the typed text */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 whitespace-pre"
                  >
                    <span className="invisible">{value}</span>
                    <span className="caret" />
                  </span>
                </span>
              </label>
            </div>
          </div>

          {locked && lines.length === 0 && (
            <p className="term pb-6 text-[color:var(--muted-2)]" aria-hidden="true">
              ↵ enter to run · tab to complete
            </p>
          )}
        </div>
      </section>

      <div className="site-body">{children}</div>
    </div>
  );
}
