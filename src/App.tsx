import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  Check,
  Code2,
  Copy,
  Eye,
  Github,
  Globe,
  MessagesSquare,
  MousePointer2,
  Workflow,
} from "lucide-react";

const INSTALL = "curl -fsSL https://fleet.sh/install | sh";
const ICON = { strokeWidth: 1.8 };

export default function App() {
  return (
    <div className="min-h-screen bg-linen text-ink antialiased">
      <Nav />
      <Hero />
      <Features />
      <ProblemSolutions />
      <HowItWorks />
      <Cta />
      <Footer />
    </div>
  );
}

// ---------------- Nav ----------------
function Nav() {
  return (
    <nav className="sticky top-0 z-30 border-b border-rule-soft bg-linen/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 sm:px-10">
        <a href="#" className="flex items-center gap-2.5">
          <span className="grid h-6 w-6 place-items-center rounded-full border border-ink/40">
            <span className="h-1.5 w-1.5 rounded-full bg-ink" />
          </span>
          <span className="font-serif text-base tracking-tight">fleet</span>
        </a>
        <div className="flex items-center gap-1">
          <a
            href="#how"
            className="px-3 py-1.5 text-xs text-mute transition-colors hover:text-ink"
          >
            How it works
          </a>
          <a
            href="#install"
            className="px-3 py-1.5 text-xs text-mute transition-colors hover:text-ink"
          >
            Install
          </a>
          <a
            href="https://github.com/gkkirsch/fleet"
            target="_blank"
            rel="noopener"
            className="ml-1 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-mute transition-colors hover:text-ink"
          >
            <Github className="h-3.5 w-3.5" {...ICON} />
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}

// ---------------- Hero ----------------
function Hero() {
  return (
    <section className="relative px-6 pt-20 pb-28 sm:px-10 md:pt-28 md:pb-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 md:grid-cols-[1.05fr_0.95fr] md:gap-20">
        {/* Left: copy */}
        <div>
          <p className="animate-fade-up text-[11px] font-medium uppercase tracking-[0.22em] text-mute">
            A calm dashboard for Claude Code
          </p>
          <h1
            className="animate-fade-up font-display mt-5 text-5xl leading-[1.04] tracking-tight text-ink sm:text-6xl md:text-[68px]"
            style={{ animationDelay: "60ms" }}
          >
            A quiet desk for{" "}
            <span className="italic font-light text-mute">every agent.</span>
          </h1>
          <p
            className="animate-fade-up mt-7 max-w-xl text-base leading-[1.7] text-mute sm:text-[17px]"
            style={{ animationDelay: "140ms" }}
          >
            Fleet gives every Claude Code orchestrator its own Chrome window,
            its own live artifact preview, and its own schedule. You watch them
            build — you don't have to ask.
          </p>

          <div
            className="animate-fade-up mt-9 max-w-md"
            style={{ animationDelay: "220ms" }}
          >
            <InstallLine />
            <p className="mt-3 text-xs text-mute-soft">
              Uses your existing Claude Max subscription.
            </p>
          </div>
        </div>

        {/* Right: mock dashboard */}
        <div
          className="animate-fade-up md:justify-self-end"
          style={{ animationDelay: "280ms" }}
        >
          <DashboardMock />
        </div>
      </div>
    </section>
  );
}

function InstallLine() {
  const [copied, setCopied] = useState(false);
  function copy() {
    navigator.clipboard.writeText(INSTALL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  }
  return (
    <div className="flex items-center gap-3 rounded-xl border border-rule bg-paper px-4 py-3 shadow-[0_1px_0_rgba(26,23,20,0.04)]">
      <span className="select-none font-mono text-sm text-mute-soft">$</span>
      <code className="min-w-0 flex-1 select-all overflow-hidden font-mono text-[13px] text-ink/85">
        {INSTALL}
      </code>
      <button
        onClick={copy}
        aria-label="Copy install command"
        className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-mute transition-colors hover:bg-ink/5 hover:text-ink"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-matcha" {...ICON} />
        ) : (
          <Copy className="h-3.5 w-3.5" {...ICON} />
        )}
      </button>
    </div>
  );
}

function DashboardMock() {
  return (
    <div className="relative w-full max-w-md">
      {/* Window */}
      <div className="overflow-hidden rounded-2xl border border-rule bg-paper shadow-[0_30px_80px_-30px_rgba(26,23,20,0.18),0_2px_0_rgba(26,23,20,0.04)]">
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-rule-soft px-3.5 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-ink/15" />
            <span className="h-2 w-2 rounded-full bg-ink/15" />
            <span className="h-2 w-2 rounded-full bg-ink/15" />
          </div>
          <div className="ml-2 flex-1 text-center">
            <span className="font-mono text-[10px] text-mute-soft">
              fleet · localhost:3000
            </span>
          </div>
          <span className="w-8" />
        </div>

        {/* Body: sidebar + chat */}
        <div className="grid grid-cols-[120px_1fr] min-h-[300px]">
          {/* Sidebar */}
          <div className="space-y-3 border-r border-rule-soft bg-linen/60 px-3 py-3.5">
            <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-mute-soft">
              Orchestrators
            </p>
            <div className="space-y-1">
              <SidebarRow label="dispatch" active />
              <SidebarRow label="web-builder" pulse />
              <SidebarRow label="research" />
              <SidebarRow label="ops" muted />
            </div>
          </div>

          {/* Chat */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 border-b border-rule-soft px-3.5 py-2.5">
              <span className="font-mono text-[10px] text-ink">
                web-builder
              </span>
              <span className="text-[9px] text-mute-soft">live</span>
              <span className="ml-auto rounded-full bg-matcha-soft px-2 py-0.5 text-[9px] font-medium text-matcha">
                preview on
              </span>
            </div>
            <div className="flex-1 space-y-2.5 p-3.5">
              <ChatBubble side="user">
                landing page for the coffee subscription
              </ChatBubble>
              <ChatBubble side="agent">
                Scaffolded artifact <code className="font-mono">slow-brew</code>.
                Live at port 5199 — open the panel to watch.
              </ChatBubble>
              {/* Mini artifact preview */}
              <div className="mt-3 overflow-hidden rounded-lg border border-rule bg-linen-deep">
                <div className="flex items-center justify-between border-b border-rule-soft px-2.5 py-1.5">
                  <span className="font-mono text-[8px] text-mute-soft">
                    artifact · slow-brew
                  </span>
                  <span className="font-mono text-[8px] text-matcha">
                    HMR
                  </span>
                </div>
                <div className="space-y-1.5 p-3">
                  <div className="h-1.5 w-3/4 rounded-full bg-ink/15" />
                  <div className="h-1.5 w-1/2 rounded-full bg-ink/10" />
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    <div className="h-6 rounded bg-ink/10" />
                    <div className="h-6 rounded bg-ink/8" />
                    <div className="h-6 rounded bg-ink/6" />
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t border-rule-soft px-3.5 py-2.5">
              <div className="flex h-7 items-center rounded-md border border-rule bg-linen/40 px-2.5 text-[10px] text-mute-soft">
                Message web-builder…
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating chrome window pip */}
      <div className="absolute -bottom-6 -right-4 hidden w-44 rotate-2 overflow-hidden rounded-xl border border-rule bg-paper shadow-[0_24px_60px_-30px_rgba(26,23,20,0.30)] sm:block">
        <div className="flex items-center gap-1.5 border-b border-rule-soft px-2 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-ink/15" />
          <span className="h-1.5 w-1.5 rounded-full bg-ink/15" />
          <span className="h-1.5 w-1.5 rounded-full bg-ink/15" />
          <span className="ml-1.5 font-mono text-[8px] text-mute-soft">
            web-builder · chrome
          </span>
        </div>
        <div className="h-20 bg-gradient-to-b from-linen-deep to-paper" />
      </div>
    </div>
  );
}

function SidebarRow({
  label,
  active,
  pulse,
  muted,
}: {
  label: string;
  active?: boolean;
  pulse?: boolean;
  muted?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
        active ? "bg-ink/5" : ""
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          pulse ? "bg-matcha pulse-soft" : muted ? "bg-ink/15" : "bg-ink/35"
        }`}
      />
      <span
        className={`font-mono text-[10px] ${
          muted ? "text-mute-soft" : "text-ink/85"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function ChatBubble({
  side,
  children,
}: {
  side: "user" | "agent";
  children: React.ReactNode;
}) {
  if (side === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-xl rounded-br-sm bg-ink/85 px-3 py-1.5 text-[10px] leading-snug text-paper">
          {children}
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-start">
      <div className="max-w-[88%] rounded-xl rounded-bl-sm border border-rule bg-linen/60 px-3 py-1.5 text-[10px] leading-snug text-ink/85">
        {children}
      </div>
    </div>
  );
}

// ---------------- Features ----------------
function Features() {
  const items = [
    {
      icon: Globe,
      title: "A browser per agent",
      body: "Each orchestrator drives its own headed Chrome window with a dedicated profile. No tab pollution, no cookie collisions, no asking which session is logged in.",
    },
    {
      icon: Eye,
      title: "Live previews while it builds",
      body: "Vite HMR pushes every save into the dashboard the moment a file changes. Hover any element to enter design mode and queue a comment back to the agent.",
    },
    {
      icon: CalendarClock,
      title: "Schedules baked in",
      body: "Recurring jobs live next to your orchestrators — not in a separate cron file. Daily reports, nightly checks, and standup digests run on their own.",
    },
  ];
  return (
    <Section>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 sm:px-10 md:grid-cols-3 md:gap-10">
        {items.map(({ icon: Icon, title, body }) => (
          <Reveal key={title}>
            <article className="flex flex-col">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-rule bg-paper text-ink">
                <Icon className="h-4 w-4" {...ICON} />
              </span>
              <h3 className="font-serif mt-5 text-xl tracking-tight text-ink">
                {title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-mute">{body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

// ---------------- Problem / Solution ----------------
function ProblemSolutions() {
  const pairs = [
    {
      problem:
        "Switching between agents loses context — your terminal, your tabs, your auth state all collide.",
      solution:
        "Fleet keeps each orchestrator isolated end-to-end. Its own Chrome profile, its own working directory, its own session cache. Nothing leaks.",
    },
    {
      problem:
        "You can't see what your agent is building until it's done. By then, the wrong thing already exists.",
      solution:
        "Live HMR preview while it builds. The dashboard renders the artifact as the agent writes it — feedback shrinks from minutes to seconds.",
    },
    {
      problem:
        "Comments on a design get lost in chat. Screenshots and arrows scroll off the top.",
      solution:
        "Hover any element in the live preview, type a note, and the dashboard queues it as a structured reply for the agent. The next iteration knows what you meant.",
    },
  ];
  return (
    <Section divide>
      <div className="mx-auto max-w-4xl space-y-24 px-6 sm:px-10">
        {pairs.map((p, i) => (
          <Reveal key={i}>
            <div className="grid grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-2">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-mute-soft">
                  The friction
                </p>
                <p className="font-serif mt-4 text-2xl leading-snug text-ink/80">
                  {p.problem}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-matcha">
                  In fleet
                </p>
                <p className="font-serif mt-4 text-2xl leading-snug text-ink">
                  {p.solution}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

// ---------------- How it works ----------------
function HowItWorks() {
  return (
    <Section divide id="how">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <Reveal>
          <div className="text-center">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-mute">
              How it works
            </p>
            <h2 className="font-display mt-4 text-3xl leading-tight text-ink sm:text-4xl">
              Three steps. One quiet loop.
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-16 grid grid-cols-1 items-stretch gap-6 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-3">
            <Step
              n="01"
              icon={MessagesSquare}
              title="You talk to dispatch"
              body="One persistent inbox. Plain language. Dispatch knows every orchestrator and what it owns."
            />
            <Connector />
            <Step
              n="02"
              icon={Workflow}
              title="It routes to an orch"
              body="The right orchestrator picks it up — already loaded with its tools, its browser, and its history with you."
            />
            <Connector />
            <Step
              n="03"
              icon={Code2}
              title="You watch it build"
              body="Artifacts render live in the panel. Hover to comment. Approve. Ship."
            />
          </div>
        </Reveal>

        <Reveal>
          <p className="mt-14 flex items-center justify-center gap-2 text-center text-sm text-mute">
            <MousePointer2 className="h-3.5 w-3.5" {...ICON} />
            Hover any element in a preview to leave the agent a note.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

function Step({
  n,
  icon: Icon,
  title,
  body,
}: {
  n: string;
  icon: typeof MessagesSquare;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl border border-rule bg-paper p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-[0.18em] text-mute-soft">
          {n}
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-lg border border-rule text-ink">
          <Icon className="h-4 w-4" {...ICON} />
        </span>
      </div>
      <h3 className="font-serif mt-5 text-lg tracking-tight text-ink">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-[1.7] text-mute">{body}</p>
    </div>
  );
}

function Connector() {
  return (
    <div className="hidden items-center justify-center md:flex">
      <ArrowRight className="h-4 w-4 text-mute-soft" {...ICON} />
    </div>
  );
}

// ---------------- CTA ----------------
function Cta() {
  return (
    <Section divide id="install">
      <div className="mx-auto max-w-2xl px-6 text-center sm:px-10">
        <Reveal>
          <h2 className="font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
            Stop guessing. <span className="italic font-light text-mute">Watch it build.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[15px] leading-[1.7] text-mute">
            One install. Your dashboard runs locally and uses the Claude Max
            subscription you already pay for.
          </p>
          <div className="mt-10">
            <InstallLine />
          </div>
          <div className="mt-6 flex items-center justify-center gap-4 text-xs text-mute-soft">
            <a
              href="https://github.com/gkkirsch/fleet"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              <Github className="h-3.5 w-3.5" {...ICON} />
              Star on GitHub
            </a>
            <span className="text-ink/15">·</span>
            <span>MIT licensed</span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

// ---------------- Footer ----------------
function Footer() {
  return (
    <footer className="border-t border-rule-soft px-6 py-8 sm:px-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between text-xs text-mute-soft">
        <div className="flex items-center gap-2">
          <span className="grid h-4 w-4 place-items-center rounded-full border border-ink/20">
            <span className="h-1 w-1 rounded-full bg-ink/60" />
          </span>
          <span className="font-serif">fleet</span>
        </div>
        <span>Built quietly · {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}

// ---------------- Layout helpers ----------------
function Section({
  children,
  divide,
  id,
}: {
  children: React.ReactNode;
  divide?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`relative px-0 py-24 sm:py-28 md:py-32 ${
        divide ? "border-t border-rule-soft" : ""
      }`}
    >
      {children}
    </section>
  );
}

function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -60px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="reveal">
      {children}
    </div>
  );
}
