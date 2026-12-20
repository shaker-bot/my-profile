"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import {
  RESUME_URL,
  certifications,
  contacts,
  education,
  experiences,
  skillGroups,
  yearsOf,
} from "@/lib/profile";
import { projects } from "@/lib/projects";
import { hobbies, isPlaceholder } from "@/lib/hobbies";

/*
  A tiny shell that greets visitors and unlocks the site. Only the
  commands listed by `help` exist; anything else gets a plain
  "not found" with a pointer back to `help`.
*/

type Line = { id: number; kind: "in" | "out" | "sys"; body: ReactNode };

const PROMPT = "guest@mathews ~ %";

const SECTIONS = ["experience", "skills", "education", "contact"] as const;
/* Separate pages that `open` can go to. */
const PAGES: Record<string, string> = { projects: "/projects", hobbies: "/hobbies" };
const OPEN_TARGETS = [...SECTIONS, ...Object.keys(PAGES)];

const COMMANDS: { name: string; about: string }[] = [
  { name: "help", about: "List these commands" },
  { name: "whoami", about: "A short introduction" },
  { name: "experience", about: "Where I have worked" },
  { name: "skills", about: "Languages, platforms and tools" },
  { name: "education", about: "Degrees and certifications" },
  { name: "projects", about: "Side projects I'm building" },
  { name: "hobbies", about: "What I do off the clock" },
  { name: "contact", about: "Email, LinkedIn and GitHub" },
  { name: "resume", about: "Link to my resume (PDF)" },
  { name: "clear", about: "Clear the screen" },
  { name: "open", about: "Unlock the site. Try: open experience, open projects" },
];

const NAMES = COMMANDS.map((c) => c.name);

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target={href.startsWith("mailto:") ? undefined : "_blank"}
    rel="noopener noreferrer"
    className="underline decoration-[color:var(--muted-2)] underline-offset-4 hover:text-[color:var(--accent)] hover:decoration-[color:var(--accent)]"
  >
    {children}
  </a>
);

const Cmd = ({ children }: { children: ReactNode }) => (
  <span className="text-[color:var(--accent)]">{children}</span>
);

function respond(cmd: string, arg: string | undefined): ReactNode | "clear" | { open: string | undefined } {
  switch (cmd) {
    case "help":
      return (
        <div>
          <div className="text-[color:var(--muted)]">Available commands:</div>
          <div className="mt-1 grid grid-cols-[7.5rem_1fr] gap-x-4">
            {COMMANDS.map((c) => (
              <div key={c.name} className="contents">
                <Cmd>{c.name}</Cmd>
                <span className="text-[color:var(--muted)]">{c.about}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 text-[color:var(--muted-2)]">Tab completes a command. ↑ and ↓ walk your history.</div>
        </div>
      );
    case "whoami":
      return (
        <div className="max-w-[60ch]">
          Abhishek Mathews. Senior software engineer in {contacts.base}, with 8+ years building
          cloud infrastructure, identity systems and developer tools. Currently on Platform IAM at Alarm.com.
        </div>
      );
    case "experience":
      return (
        <div>
          {experiences.map((e) => (
            <div key={e.company + e.period} className="grid grid-cols-[7.5rem_1fr] gap-x-4">
              <span className="text-[color:var(--muted)] tabular-nums">{yearsOf(e.period)}</span>
              <span>
                {e.company} <span className="text-[color:var(--muted)]">· {e.role}</span>
              </span>
            </div>
          ))}
          <div className="mt-2 text-[color:var(--muted-2)]">
            Type <Cmd>open experience</Cmd> to read the details.
          </div>
        </div>
      );
    case "skills":
      return (
        <div>
          {skillGroups.map((g) => (
            <div key={g.title} className="grid grid-cols-[10rem_1fr] gap-x-4">
              <span className="text-[color:var(--muted)]">{g.title}</span>
              <span>{g.skills.join(", ")}</span>
            </div>
          ))}
        </div>
      );
    case "education":
      return (
        <div>
          {education.map((e) => (
            <div key={e.degree}>
              {e.degree} <span className="text-[color:var(--muted)]">· {e.institution}</span>
            </div>
          ))}
          {certifications.map((c) => (
            <div key={c.name}>
              {c.issuer} {c.name}
            </div>
          ))}
        </div>
      );
    case "projects":
      return (
        <div className="space-y-3">
          {projects.map((p) => (
            <div key={p.slug}>
              <div>
                <span className="text-[color:var(--foreground)]">{p.name}</span>{" "}
                <span className="text-[color:var(--muted)]">· {p.status} · {p.platforms}</span>
              </div>
              <div className="text-[color:var(--muted)] max-w-[60ch]">{p.tagline}</div>
              <div className="text-[color:var(--muted-2)]">
                {p.toolGroups.find((g) => g.label === "Build")?.tools.join(", ")}
              </div>
              <div className="flex flex-wrap gap-x-4">
                {p.live && <A href={p.live}>{p.live.replace(/^https?:\/\//, "")}</A>}
                <A href={p.repo}>source</A>
              </div>
            </div>
          ))}
          <div className="text-[color:var(--muted-2)]">
            Type <Cmd>open projects</Cmd> for screenshots and the full stack.
          </div>
        </div>
      );
    case "hobbies":
      return (
        <div>
          {hobbies
            .filter((h) => h.title !== "Side Projects")
            .map((h) => {
              const items = h.items.filter((i) => !isPlaceholder(i));
              return (
                <div key={h.title} className="grid grid-cols-[7.5rem_1fr] gap-x-4">
                  <span className="text-[color:var(--muted)]">{h.title.toLowerCase()}</span>
                  <span>
                    {items.length
                      ? items.map((i) => (i.tag ? `${i.title} (${i.tag.toLowerCase()})` : i.title)).join(", ")
                      : <span className="text-[color:var(--muted)]">{h.description}</span>}
                  </span>
                </div>
              );
            })}
          <div className="mt-2 text-[color:var(--muted-2)]">
            Type <Cmd>open hobbies</Cmd> to see more.
          </div>
        </div>
      );
    case "contact":
      return (
        <div className="grid grid-cols-[7.5rem_1fr] gap-x-4">
          <span className="text-[color:var(--muted)]">email</span>
          <A href={`mailto:${contacts.email}`}>{contacts.email}</A>
          <span className="text-[color:var(--muted)]">linkedin</span>
          <A href={contacts.linkedin}>linkedin.com/in/mathewsabhishek</A>
          <span className="text-[color:var(--muted)]">github</span>
          <A href={contacts.github}>github.com/shaker-bot</A>
        </div>
      );
    case "resume":
      return (
        <div>
          Resume (PDF): <A href={RESUME_URL}>AbhishekM_Resume.pdf</A>
        </div>
      );
    case "clear":
      return "clear";
    case "open":
    case "unlock":
    case "enter":
    case "start": {
      if (!arg) return { open: undefined };
      const target = arg.toLowerCase();
      if (PAGES[target]) return { open: PAGES[target] };
      if ((SECTIONS as readonly string[]).includes(target)) return { open: target };
      return (
        <div>
          Nothing called “{arg}” to open. Try <Cmd>open</Cmd>, or one of: {OPEN_TARGETS.join(", ")}.
        </div>
      );
    }
    case "sudo":
      return <div>No admin rights here. <Cmd>open</Cmd> works without them.</div>;
    case "ls":
      return <div>{OPEN_TARGETS.join("   ")}</div>;
    default:
      return (
        <div>
          command not found: {cmd}. Type <Cmd>help</Cmd> to see what works.
        </div>
      );
  }
}

const GREETING = "Hello, I'm Abhishek Mathews.";

export default function Terminal({ onUnlock }: { onUnlock: (target?: string) => void }) {
  const reduceMotion = useReducedMotion();
  const [typed, setTyped] = useState(reduceMotion ? GREETING.length : 0);
  const [booted, setBooted] = useState(!!reduceMotion);
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [lastLogin, setLastLogin] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  useEffect(() => {
    setLastLogin(
      new Date().toLocaleString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    );
  }, []);

  // Type the greeting once, then reveal the rest and the prompt.
  useEffect(() => {
    if (reduceMotion) {
      setTyped(GREETING.length);
      setBooted(true);
      return;
    }
    let i = 0;
    const start = setTimeout(function tick() {
      i += 1;
      setTyped(i);
      if (i < GREETING.length) {
        timer = setTimeout(tick, 34 + Math.random() * 30);
      } else {
        timer = setTimeout(() => setBooted(true), 260);
      }
    }, 450);
    let timer: ReturnType<typeof setTimeout> = start;
    return () => clearTimeout(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (booted) inputRef.current?.focus({ preventScroll: true });
  }, [booted]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, booted]);

  const push = (...add: Omit<Line, "id">[]) =>
    setLines((prev) => [...prev, ...add.map((l) => ({ ...l, id: nextId.current++ }))]);

  const run = (raw: string) => {
    const input = raw.trim();
    if (busy) return;
    if (input) setHistory((h) => [...h, input]);
    setCursor(null);
    setValue("");
    if (!input) {
      push({ kind: "in", body: "" });
      return;
    }
    const [cmd, ...rest] = input.split(/\s+/);
    const result = respond(cmd.toLowerCase(), rest[0]);
    if (result === "clear") {
      setLines([]);
      return;
    }
    if (result && typeof result === "object" && "open" in result) {
      const target = (result as { open: string | undefined }).open;
      setBusy(true);
      push(
        { kind: "in", body: input },
        { kind: "sys", body: target ? `Unlocking the site at ${target.replace(/^\//, "")}…` : "Unlocking the site…" }
      );
      setTimeout(() => onUnlock(target), reduceMotion ? 0 : 650);
      return;
    }
    push({ kind: "in", body: input }, { kind: "out", body: result as ReactNode });
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      run(value);
    } else if (e.key === "ArrowUp") {
      if (!history.length) return;
      e.preventDefault();
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown") {
      if (cursor === null) return;
      e.preventDefault();
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setValue("");
      } else {
        setCursor(next);
        setValue(history[next]);
      }
    } else if (e.key === "Tab") {
      const v = value.trim().toLowerCase();
      if (!v) return;
      e.preventDefault();
      if (v.startsWith("open ")) {
        const part = v.slice(5);
        const hit = OPEN_TARGETS.filter((s) => s.startsWith(part));
        if (hit.length === 1) setValue(`open ${hit[0]}`);
        return;
      }
      const hits = NAMES.filter((n) => n.startsWith(v));
      if (hits.length === 1) setValue(hits[0]);
      else if (hits.length > 1) push({ kind: "in", body: value }, { kind: "out", body: hits.join("   ") });
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div>
      <div
        className="glass overflow-hidden rounded-[22px]"
        onClick={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
        }}
      >
        {/* Title bar */}
        <div className="relative flex items-center px-5 h-11 border-b border-[color:var(--rule)]">
          <span className="flex gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-white/[0.14]" />
            <span className="h-3 w-3 rounded-full bg-white/[0.10]" />
            <span className="h-3 w-3 rounded-full bg-white/[0.07]" />
          </span>
          <span className="absolute inset-x-0 text-center text-[0.8125rem] text-[color:var(--muted)] pointer-events-none">
            abhishek — welcome
          </span>
        </div>

        {/* Screen */}
        <div
          ref={scrollRef}
          role="log"
          aria-live="polite"
          aria-label="Terminal"
          className="term term-scroll px-5 sm:px-7 py-6 h-[min(64vh,500px)] overflow-y-auto"
        >
          <div className="text-[color:var(--muted-2)]" suppressHydrationWarning>
            {lastLogin ? `Last login: ${lastLogin} on ttys001` : "\u00a0"}
          </div>

          <p className="mt-4 text-[1.35rem] sm:text-[1.6rem] leading-snug text-[color:var(--foreground)] font-medium">
            <span>{GREETING.slice(0, typed)}</span>
            {!booted && <span className="caret ml-0.5" aria-hidden="true" />}
          </p>

          {booted && (
            <div className="mt-2">
              <p className="text-[color:var(--muted)]">
                Senior software engineer. Cloud platforms, identity and developer tools.
              </p>
              <p className="mt-4">
                Type <Cmd>&quot;help&quot;</Cmd> to see what you can do here.
              </p>

              <div className="mt-4 space-y-3">
                {lines.map((l) =>
                  l.kind === "in" ? (
                    <div key={l.id} className="break-words">
                      <span className="text-[color:var(--muted-2)]">{PROMPT}</span> {l.body}
                    </div>
                  ) : l.kind === "sys" ? (
                    <div key={l.id} className="text-[color:var(--online)]">
                      {l.body}
                    </div>
                  ) : (
                    <div key={l.id} className="text-[color:var(--foreground)]/90 break-words">
                      {l.body}
                    </div>
                  )
                )}
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <label htmlFor="term-input" className="shrink-0 text-[color:var(--muted-2)]">
                  {PROMPT}
                  <span className="sr-only"> Type a command</span>
                </label>
                <input
                  id="term-input"
                  ref={inputRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKeyDown}
                  disabled={busy}
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                  className="term-input flex-1 min-w-0"
                />
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
