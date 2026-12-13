import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, ShieldCheck, Timer, X } from "lucide-react";
import { useRef, type CSSProperties, type ReactNode } from "react";

import heroImage from "@/assets/child-tablet-dark.jpg.asset.json";
import tiredMother from "@/assets/tired-mother.jpg.asset.json";
import forestChild from "@/assets/child-exploring-forest.jpg.asset.json";
import drawingTogether from "@/assets/mother-son-drawing.jpg.asset.json";
import natureWalk from "@/assets/children-nature-walk.jpg.asset.json";
import { BrandFilm, type BrandFilmHandle } from "@/components/BrandFilm";
import { BundleThumbnail } from "@/components/BundleThumbnail";
import { FaqItem } from "@/components/FaqItem";
import { Reveal } from "@/components/Reveal";
import { CHECKOUT_URL, QUIZ_URL } from "@/lib/links";
import { cn } from "@/lib/utils";

const TITLE = "The Genius Detox™ System — Break the Parenting Deadlock";
const DESCRIPTION =
  "All it takes is 10 minutes a day to clear environmental toxins, awaken their 7 inner geniuses, and reclaim your child's cognitive sovereignty.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Deadlock />
      <Revolution />
      <SystemSection />
      <Protocol />
      <Transformation />
      <AllAccess />
      <Pricing />
      <ForYou />
      <Faq />
      <FinalCta />
    </>
  );
}

/* ---------- shared bits ---------- */

function SectionHeading({
  eyebrow,
  children,
  ghost,
  align = "left",
}: {
  eyebrow?: string;
  children: ReactNode;
  ghost?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("relative", align === "center" && "text-center")}>
      {ghost && (
        <span
          aria-hidden
          className={cn(
            "ghost-word absolute -top-10 -z-10 text-[5.5rem] sm:text-[9rem] lg:text-[11rem]",
            align === "center" ? "left-1/2 -translate-x-1/2" : "-left-2",
          )}
        >
          {ghost}
        </span>
      )}
      {eyebrow && (
        <p className="mb-4 text-xs font-medium tracking-[0.3em] text-primary uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="heading-display text-4xl text-balance text-foreground sm:text-5xl lg:text-6xl">
        {children}
      </h2>
      <span
        aria-hidden
        className={cn(
          "mt-5 block h-0.5 w-24 bg-[image:var(--gradient-gold)]",
          align === "center" && "mx-auto",
        )}
      />
    </div>
  );
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-foreground">{children}</strong>;
}

/* ---------- hero ---------- */

function Hero() {
  const film = useRef<BrandFilmHandle>(null);

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <img
        src={heroImage.url}
        alt=""
        fetchPriority="high"
        width={1600}
        height={1067}
        className="animate-slow-zoom absolute inset-0 -z-20 size-full object-cover opacity-80"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--surface-deep)_8%,color-mix(in_oklab,var(--surface-deep)_45%,transparent)_60%,color-mix(in_oklab,var(--surface-deep)_25%,transparent)),linear-gradient(0deg,var(--background),transparent_30%)]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div>
          <p
            className="animate-rise-in mb-6 text-xs font-medium tracking-[0.3em] text-primary uppercase"
            style={{ "--delay": "100ms" } as CSSProperties}
          >
            The Genius Detox™ · The AIQ Revolution™
          </p>
          <h1
            className="heading-display animate-rise-in text-5xl text-balance sm:text-6xl lg:text-7xl"
            style={{ "--delay": "250ms" } as CSSProperties}
          >
            <span className="text-gold">The Parenting Deadlock:</span> Working Harder, But Losing
            Control Every Single Day.
          </h1>
          <div
            className="animate-rise-in mt-10"
            style={{ "--delay": "500ms" } as CSSProperties}
          >
            <button type="button" className="btn-glow" onClick={() => film.current?.play()}>
              Watch &amp; Break the Deadlock
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
        <div className="animate-rise-in" style={{ "--delay": "650ms" } as CSSProperties}>
          <BrandFilm ref={film} />
        </div>
      </div>
    </section>
  );
}

/* ---------- section 1 ---------- */

function Deadlock() {
  return (
    <section id="deadlock" className="relative py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal variant="left" className="relative">
          <span
            aria-hidden
            className="ghost-word absolute -top-16 -left-6 -z-10 text-[7rem] sm:text-[11rem]"
          >
            Deadlock
          </span>
          <div className="overflow-hidden rounded-2xl ring-1 ring-border">
            <img
              src={tiredMother.url}
              alt="An exhausted mother holding her head while her child leans on her"
              loading="lazy"
              width={1600}
              height={994}
              className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
        </Reveal>
        <Reveal variant="right">
          <SectionHeading>The Parenting Deadlock</SectionHeading>
          <p className="mt-8 text-lg font-medium text-foreground">
            No time. No method. Just an endless loop of friction and burnout.
          </p>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Every day, you watch vibrant potential get choked out by a toxic environment—from
            digital static to broken educational and relational loops. You try to fix it, but
            you're exhausted. You're reacting, not leading.
          </p>
          <p className="mt-8 border-l-2 border-primary pl-5 text-lg font-semibold text-foreground">
            The Parenting Deadlock is real. But you don't have to stay trapped in it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- section 2 ---------- */

const GENIUSES = [
  "Self Genius",
  "Logic Genius",
  "People Genius",
  "Voice Genius",
  "Nature Genius",
  "Space Genius",
  "Body Genius",
];

function Revolution() {
  return (
    <section id="revolution" className="relative bg-surface-deep py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal variant="left">
          <SectionHeading eyebrow="The AIQ Revolution" ghost="AIQ">
            The Solution Isn't More Discipline. It’s a Total Cognitive Reset.
          </SectionHeading>
          <p className="mt-8 leading-relaxed text-muted-foreground">
            Traditional education prepares children to follow rules, memorize data, and compete
            with algorithms—games they are destined to lose.
          </p>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            <Strong>The AIQ Revolution™</Strong> changes the rules of engagement. By detoxing the 4
            environmental toxins (digital, relational, educational, and internal), we clear the
            static and awaken the <Strong>Seven Inner Geniuses</Strong> dormant inside every
            child:
          </p>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {GENIUSES.map((genius, i) => (
              <li key={genius}>
                <Reveal variant="zoom" delay={i * 80}>
                  <span className="block rounded-full border border-primary/40 bg-card px-4 py-2 font-serif text-lg text-primary italic transition-colors duration-300 hover:bg-primary hover:text-primary-foreground">
                    {genius}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-8 leading-relaxed text-muted-foreground">
            <Strong>The result? AIQ: Adaptability-Intelligence.</Strong> The supreme superpower to
            think critically, pivot fast, and stand as an independent leader when there is no
            script left to follow.
          </p>
        </Reveal>
        <Reveal variant="right" className="relative">
          <div
            aria-hidden
            className="absolute -inset-4 -z-10 rounded-[2rem] border border-primary/25"
          />
          <div className="overflow-hidden rounded-2xl">
            <img
              src={forestChild.url}
              alt="A child exploring a forest with a magnifying glass"
              loading="lazy"
              width={1600}
              height={1067}
              className="aspect-[4/5] w-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
        </Reveal>
      </div>
      <Reveal className="mx-auto mt-16 max-w-4xl px-5 lg:mt-20">
        <div className="relative overflow-hidden rounded-2xl bg-background shadow-[0_40px_120px_-40px_var(--glow-gold)] ring-1 ring-primary/40">
          <iframe
            src="https://www.youtube.com/embed/sE0dSyLEKNY"
            title="The AIQ Revolution video"
            width={1337}
            height={752}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="block aspect-video h-auto w-full border-0"
          />
        </div>
        <div className="mt-[20px] text-center">
          <a
            href={QUIZ_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold max-w-full text-base sm:text-lg"
          >
            👉 🔍 Take the Free 3-Minute Stewardship Diagnostic Quiz →
          </a>
        </div>
        <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
          © 2026 The AIQ Revolution. All rights reserved. Published by The Genius Detox™ &amp; The
          AIQ Revolution™. Founder, Angierain
        </p>
      </Reveal>
    </section>
  );
}

/* ---------- section 3 ---------- */

const VAULT: { icon: string; title: string; body: ReactNode }[] = [
  {
    icon: "📘",
    title: "The AIQ Playbook:",
    body: 'Your 30-day master blueprint to transition from an exhausted "crisis manager" to an empowered family architect.',
  },
  {
    icon: "🗺️",
    title: "21 Genius Awakening Maps (All 3 Age Groups):",
    body: "Step-by-step, friction-free daily action plans tailored for every stage of development.",
  },
  {
    icon: "🃏",
    title: "30 Challenge Cards:",
    body: "Daily micro-missions designed to spark real-world problem-solving and break digital dependency.",
  },
  {
    icon: "🧠",
    title: "Neuro-Wisdom Cards & No-Guilt Vouchers:",
    body: (
      <>
        Emergency nervous-system regulation tools for <em>you</em>.{" "}
        <em>(Because you cannot lead a family when your own cup is bone dry.)</em>
      </>
    ),
  },
  {
    icon: "📊",
    title: "The Parent Detox Tracker:",
    body: "Simple, high-clarity daily check-ins to monitor your family's environmental shift.",
  },
];

const AUDIO_BENEFITS = [
  "Dissolves parental burnout & deep nervous system fatigue.",
  "Releases daily anxiety and regains inner calm within minutes.",
  "Cultivates emotional resilience and sharp mental clarity.",
  "Shifts you from reactive frustration to grounded authority.",
  "Reinforces alignment with 'Raising thinkers, not followers.'",
];

function SystemSection() {
  return (
    <section id="system" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal variant="zoom" className="flex flex-col items-center">
            <BundleThumbnail />
            <p className="mt-5 max-w-[600px] text-center text-xs leading-relaxed text-muted-foreground">
              Please note: This is a digital product. You will receive instant access to all PDFs
              and printable files immediately after purchase. (Mockup for illustration purposes
              only.)
            </p>
          </Reveal>
          <Reveal variant="right">
            <p className="text-xl leading-snug font-semibold text-foreground sm:text-2xl">
              And NO, you don't need a 20-hour theoretical course to do it. All it takes is 10
              minutes a day to clear environmental toxins, awaken their 7 inner geniuses, and
              reclaim your child's cognitive sovereignty.
            </p>
          </Reveal>
        </div>

        <div className="mt-24">
          <Reveal>
            <SectionHeading align="center" ghost="Detox">
              Introducing: The Genius Detox™ System
            </SectionHeading>
          </Reveal>
          <Reveal className="mx-auto mt-10 max-w-3xl space-y-5 text-center leading-relaxed text-muted-foreground">
            <p>
              This is not another theory-heavy parenting book collecting dust on your shelf. This
              is a <Strong>complete cognitive and environmental system reset</Strong> for your
              home.
            </p>
            <p>
              Instead of forcing your child to memorize static facts (which artificial
              intelligence can now do in three seconds), we clear out the 4 toxins to awaken their{" "}
              <Strong>7 Inner Geniuses</Strong> (Logic, Self, People, Word, Body, Space, Nature).
            </p>
            <p>
              The result? <Strong>AIQ: Adaptability-Intelligence.</Strong> The supreme superpower
              to think critically, pivot fast, and stand as an independent leader when there is no
              script left to follow.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-[1.15fr_1fr]">
          <Reveal variant="left">
            <div className="h-full rounded-2xl border border-border bg-card p-7 sm:p-10">
              <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                🎁 What’s Inside Your $47 All-Access Vault ($214 Total Value):
              </h3>
              <ul className="mt-8 space-y-6">
                {VAULT.map((item, i) => (
                  <li key={item.title}>
                    <Reveal delay={i * 90} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                      <span
                        aria-hidden
                        className="grid size-12 place-items-center rounded-xl border border-primary/30 bg-surface-deep text-2xl"
                      >
                        {item.icon}
                      </span>
                      <p className="leading-relaxed text-muted-foreground">
                        <Strong>{item.title}</Strong> {item.body}
                      </p>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal variant="right">
            <div className="relative h-full overflow-hidden rounded-2xl border border-primary/50 bg-surface-deep p-7 sm:p-10">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,var(--glow-gold),transparent_70%)] opacity-50"
              />
              <p className="relative text-sm font-semibold tracking-wider text-primary">
                🎁 SPECIAL BONUS (INCLUDED WITH CURRENT BATCH):
              </p>
              <h3 className="heading-display relative mt-4 text-3xl sm:text-4xl">
                🎧 The 5-Minute Nervous System Reset
              </h3>
              <p className="relative mt-5 leading-relaxed text-muted-foreground">
                <Strong>(Subliminal Healing Audio):</Strong> A background subconscious healing
                audio designed to dissolve parental burnout and anxiety effortlessly. No active
                listening required.
              </p>
              <p className="relative mt-4 leading-relaxed text-muted-foreground">
                This isn’t just background noise. I use Nature-Based Neurological Entrainment. The
                specific frequencies of pure rainfall and deep forest wind activate your
                parasympathetic nervous system, creating the perfect auditory environment for your
                subconscious to absorb these 20 affirmations effortlessly
              </p>
              <div className="relative mt-8 rounded-xl border border-border bg-card/70 p-6">
                <p className="font-semibold text-foreground">
                  ✨ Here is how this audio transforms your daily parenting energy:
                </p>
                <ol className="mt-5 space-y-3">
                  {AUDIO_BENEFITS.map((benefit, i) => (
                    <li
                      key={benefit}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm font-medium text-foreground/90"
                    >
                      <span className="grid size-6 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {i + 1}
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10-minute protocol ---------- */

const PROTOCOL = [
  {
    time: "Min 1–2",
    label: "(Parent Prep):",
    body: "Pick 1 Neuro-Wisdom Card™ to quickly ground your nervous system and get the exact 1-sentence prompt for today.",
  },
  {
    time: "Min 3–7",
    label: "(Child Action):",
    body: "Your child completes 1 simple, micro-task on their assigned Genius Awakening Map™.",
  },
  {
    time: "Min 8–10",
    label: "(The Connection):",
    body: "Use our exact communication prompt to connect with your child and unlock their cognitive thinking.",
  },
];

function Protocol() {
  return (
    <section id="protocol" className="relative bg-surface-deep py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1fr_1fr]">
        <Reveal variant="left" className="relative order-last lg:order-first">
          <div className="overflow-hidden rounded-2xl ring-1 ring-border">
            <img
              src={drawingTogether.url}
              alt="A parent and child drawing together at a table"
              loading="lazy"
              width={1600}
              height={900}
              className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
          <div className="absolute -right-3 -bottom-6 grid size-28 place-items-center rounded-full bg-[image:var(--gradient-gold)] text-center text-primary-foreground shadow-[0_0_50px_-10px_var(--glow-gold)] sm:-right-6 sm:size-32">
            <span>
              <Timer className="mx-auto size-6" />
              <span className="heading-display mt-1 block text-2xl">10 Minutes</span>
            </span>
          </div>
        </Reveal>
        <Reveal variant="right">
          <SectionHeading>
            Zero Friction, Zero Overwhelm: The 10-Minute Daily Protocol
          </SectionHeading>
          <p className="mt-6 text-lg font-medium text-primary italic">
            Designed for busy parents. No extra prep required.
          </p>
          <ol className="mt-9 space-y-5">
            {PROTOCOL.map((step, i) => (
              <li key={step.time}>
                <Reveal
                  delay={i * 120}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-xl border border-border bg-card p-5 transition-colors duration-500 hover:border-primary/60"
                >
                  <span className="heading-display text-gold w-24 text-3xl">{step.time}</span>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <Strong>{step.label}</Strong> {step.body}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground italic">
            No endless 20-hour videos to watch. No heavy theoretical homework. Just 10 powerful
            minutes of daily alignment to clear environmental toxins and build real AIQ.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- section 4 ---------- */

const COMPARISON = [
  {
    metric: "Focus & Attention",
    before:
      "Glued to short-form loops. Completely unable to sustain 10 minutes of deep work.",
    after:
      "Immersive Flow. Engages in deep, creative, screen-free problem-solving naturally.",
  },
  {
    metric: "Resilience & Failure",
    before:
      "Melts down, quits instantly, or avoids hard challenges out of fear of looking stupid.",
    after:
      'Growth & Grit. Treats failure as vital data: "I haven\'t figured it out yet, let\'s try again."',
  },
  {
    metric: "Emotional Control",
    before: "Hijacked by emotional storms. Shuts down, screams, or escapes into screens.",
    after:
      "Emotional Mastery. Articulates feelings clearly and practices emotional self-regulation.",
  },
  {
    metric: "Critical Thinking",
    before:
      "Submits blindly to AI or search engines for every answer without original thought.",
    after:
      "Independent Thinker. Uses AI as a tool, questions assumptions, and thinks independently.",
  },
];

function Transformation() {
  return (
    <section id="transformation" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading align="center" eyebrow="The Transformation" ghost="Awakening">
            The AIQ Awakening: Before vs. After
          </SectionHeading>
        </Reveal>

        <div className="mt-16" role="table" aria-label="Before vs. After">
          <div
            role="row"
            className="hidden grid-cols-[0.7fr_1fr_1fr] gap-4 px-2 pb-4 text-sm font-semibold md:grid"
          >
            <span role="columnheader" className="tracking-widest text-muted-foreground uppercase">
              Metric
            </span>
            <span role="columnheader" className="text-destructive">
              Before (The Toxic Environment)
            </span>
            <span role="columnheader" className="text-primary">
              After (The AIQ Awakening)
            </span>
          </div>
          <div className="space-y-4">
            {COMPARISON.map((row, i) => (
              <Reveal key={row.metric} delay={i * 100}>
                <div role="row" className="grid gap-3 md:grid-cols-[0.7fr_1fr_1fr] md:gap-4">
                  <div
                    role="rowheader"
                    className="heading-display flex items-center rounded-xl border border-border bg-card px-6 py-5 text-2xl"
                  >
                    {row.metric}
                  </div>
                  <div
                    role="cell"
                    className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl border border-destructive/30 bg-destructive/10 px-6 py-5 text-sm leading-relaxed text-foreground/80"
                  >
                    <X className="mt-0.5 size-5 text-destructive" aria-hidden />
                    <span>
                      <span className="mb-1 block text-xs font-semibold text-destructive md:hidden">
                        Before (The Toxic Environment)
                      </span>
                      {row.before}
                    </span>
                  </div>
                  <div
                    role="cell"
                    className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl border border-primary/50 bg-primary/10 px-6 py-5 text-sm leading-relaxed text-foreground shadow-[0_20px_50px_-30px_var(--glow-gold)]"
                  >
                    <Check className="mt-0.5 size-5 text-primary" aria-hidden />
                    <span>
                      <span className="mb-1 block text-xs font-semibold text-primary md:hidden">
                        After (The AIQ Awakening)
                      </span>
                      {row.after}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- section 5 ---------- */

const STAGES = [
  {
    ages: "Ages 4–7:",
    name: "The Genius Sprout™",
    detail: "(Sensory Foundations, Emotional Grounding & Screen-Free Curiosity)",
    text: "text-stage-sprout",
    border: "border-stage-sprout/40 hover:border-stage-sprout",
    bg: "bg-stage-sprout",
  },
  {
    ages: "Ages 8–12:",
    name: "The Genius Explorer™",
    detail: "(Logic Building, Digital Boundary Setting & Focus Mastery)",
    text: "text-stage-explorer",
    border: "border-stage-explorer/40 hover:border-stage-explorer",
    bg: "bg-stage-explorer",
  },
  {
    ages: "Ages 13+:",
    name: "The Genius Sovereign™",
    detail: "(AIQ, Critical Thinking, Digital Ethics & Independent Identity)",
    text: "text-stage-sovereign",
    border: "border-stage-sovereign/40 hover:border-stage-sovereign",
    bg: "bg-stage-sovereign",
  },
];

function AllAccess() {
  return (
    <section id="all-access" className="relative bg-surface-deep py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading align="center" eyebrow='The "All-Access" Advantage' ghost="All-Access">
            Why buy a single-stage course when your child is evolving every single day?
          </SectionHeading>
        </Reveal>
        <Reveal className="mx-auto mt-10 max-w-3xl space-y-5 text-center leading-relaxed text-muted-foreground">
          <p>
            Traditional programs trap you in a funnel: they charge you $47 for an 8-year-old, and
            when your child turns 12, they upsell you another program. We don't play that game.
          </p>
          <p>
            When you claim <Strong>The Genius Detox™ System</Strong> today, you secure lifetime
            access across <Strong>all 3 Growth Stages</Strong>:
          </p>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STAGES.map((stage, i) => (
            <Reveal key={stage.name} delay={i * 140}>
              <article
                className={cn(
                  "group relative h-full overflow-hidden rounded-2xl border bg-card p-8 transition-all duration-500 hover:-translate-y-2",
                  stage.border,
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute -top-16 -right-16 size-40 rounded-full opacity-15 blur-2xl transition-opacity duration-500 group-hover:opacity-35",
                    stage.bg,
                  )}
                />
                <span aria-hidden className={cn("block size-4 rounded-full", stage.bg)} />
                <p className={cn("mt-6 text-sm font-semibold tracking-wider", stage.text)}>
                  {stage.ages}
                </p>
                <h3 className="heading-display mt-2 text-4xl">{stage.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground italic">
                  {stage.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mx-auto mt-12 max-w-3xl text-center text-muted-foreground italic">
          <p>
            Whether you have one child growing through the years or multiple kids at different
            stages, your family is completely covered for the next decade.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- section 6 ---------- */

function Pricing() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 left-1/2 -z-10 size-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--glow-gold),transparent_65%)] opacity-20"
      />
      <div className="mx-auto max-w-4xl px-5">
        <Reveal variant="zoom">
          <div
            id="pricing-guarantee"
            className="scroll-mt-6 rounded-3xl border border-primary/50 bg-card p-8 text-center shadow-[0_40px_120px_-50px_var(--glow-gold)] sm:p-14"
          >
            <p className="text-xs font-medium tracking-[0.3em] text-primary uppercase">
              Pricing &amp; Guarantee
            </p>
            <p className="heading-display mt-6 flex flex-wrap items-baseline justify-center gap-x-5 gap-y-2">
              <s className="text-4xl text-muted-foreground sm:text-5xl">$214</s>
              <span className="text-gold text-7xl sm:text-9xl">$47</span>
              <span className="text-3xl sm:text-4xl">(78% OFF TODAY)</span>
            </p>
            <p className="mt-5 text-muted-foreground italic">
              One-time payment. Lifetime digital access. Zero hidden subscriptions.
            </p>

            <div className="mt-12 grid items-center gap-8 rounded-2xl border border-border bg-surface-deep p-7 text-left sm:grid-cols-[auto_minmax(0,1fr)] sm:p-10">
              <div className="relative mx-auto grid size-36 place-items-center">
                <svg
                  aria-hidden
                  viewBox="0 0 100 100"
                  className="animate-spin-slow absolute inset-0 size-full text-primary"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="47"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="2 5"
                  />
                </svg>
                <span className="grid size-28 place-items-center rounded-full bg-[image:var(--gradient-gold)] text-primary-foreground shadow-[0_0_50px_-8px_var(--glow-gold)]">
                  <ShieldCheck className="size-14" strokeWidth={1.4} />
                </span>
              </div>
              <div>
                <h2 className="heading-display text-3xl sm:text-4xl">
                  The "Result" Guarantee (No Empty Refunds—Just Real Transformation)
                </h2>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    I don’t want you to ask for a refund. I want you to look at your child and
                    witness the undeniable shift.
                  </p>
                  <p>
                    Put this system into action for 30 days. Follow the simple daily framework.
                  </p>
                  <p>
                    If you don't witness a visible, undeniable transformation in your child's
                    focus, emotional resilience, and screen habits,{" "}
                    <Strong>I will personally give you a FREE 1-on-1 Coaching Session.</Strong>
                  </p>
                  <p className="italic">
                    Why? Because this framework does not fail when applied. You don't get your
                    money back—you get me in your corner.
                  </p>
                </div>
              </div>
            </div>

            <a href={CHECKOUT_URL} className="btn-gold mt-12 text-base sm:text-lg">
              👉 Claim My Complete Genius Detox System Now → $47
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- section 7 ---------- */

const IS_FOR_YOU = [
  "You are sick of being the \"emotional punching bag\" for your child’s daily screen tantrums.",
  "You refuse to let algorithms raise your child and want to raise a true thinker.",
  "You are ready to look in the mirror, clear your own digital clutter, and lead by absolute example.",
];

const NOT_FOR_YOU = [
  "You are looking for a magic pill to force your child into passive, robot-like obedience.",
  "You believe your child is entirely broken and your home environment requires zero changes.",
  "You are unwilling to dedicate 10 minutes a day to real connection and boundary building.",
];

function ForYou() {
  return (
    <section id="for-you" className="relative bg-surface-deep py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading align="center" ghost="For You?">
            Is This For You?
          </SectionHeading>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <Reveal variant="left">
            <div className="h-full rounded-2xl border border-stage-sprout/50 bg-stage-sprout/10 p-8 sm:p-10">
              <h3 className="flex items-center gap-3 text-xl font-semibold text-foreground">
                <span aria-hidden className="size-4 rounded-full bg-stage-sprout" />
                This IS for you if:
              </h3>
              <ul className="mt-7 space-y-5">
                {IS_FOR_YOU.map((item) => (
                  <li
                    key={item}
                    className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 leading-relaxed text-foreground/90"
                  >
                    <Check className="mt-1 size-5 text-stage-sprout" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="h-full rounded-2xl border border-border bg-muted p-8 sm:p-10">
              <h3 className="flex items-center gap-3 text-xl font-semibold text-foreground">
                <span aria-hidden className="size-4 rounded-full bg-destructive" />
                This IS NOT for you if:
              </h3>
              <ul className="mt-7 space-y-5">
                {NOT_FOR_YOU.map((item) => (
                  <li
                    key={item}
                    className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 leading-relaxed text-muted-foreground"
                  >
                    <X className="mt-1 size-5 text-destructive" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- section 8 ---------- */

function Faq() {
  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <SectionHeading align="center" ghost="FAQ">
            Frequently Asked Questions (FAQ)
          </SectionHeading>
        </Reveal>
        <Reveal className="mt-14 space-y-4">
          <FaqItem question="I am an overwhelmed, working parent. Do I actually have time for this?">
            This was built specifically for time-poor parents. It requires exactly{" "}
            <Strong>10 minutes a day</Strong>: 2 minutes to ground your own nervous system (using
            the Wisdom Cards), 5 minutes for your child's targeted daily map, and 3 minutes for
            genuine connection. It doesn't add to your workload—it eliminates the hours you
            currently waste on shouting matches and failed negotiations.
          </FaqItem>
          <FaqItem question="How do I know which age group to start with?">
            You get instant access to all three! Start with the map that matches their current
            year. When they transition into the next bracket, the advanced map is already waiting
            in your member portal.
          </FaqItem>
          <FaqItem question="Is this a physical box mailed to my doorstep?">
            No, this is an instant-access digital vault. You will receive immediate login
            credentials to download your AIQ Playbook, all 21 Genius Maps, cards, vouchers, and
            trackers to any phone, tablet, or computer.
          </FaqItem>
          <FaqItem question="What if my child is right on the boundary, like 7.5 years old?">
            Because you own both Sprout and Explorer, you have total flexibility! If they still
            need heavy sensory grounding and screen detachment, start with Sprout. If they are
            already fighting homework and digital resistance, jump straight into Explorer.
          </FaqItem>
          <FaqItem question="What if I'm still on the fence about where my family stands?">
            Take our 3-minute Stewardship Diagnostic Quiz first. It will instantly diagnose which
            toxic leak is currently draining your family's energy.
          </FaqItem>
          <FaqItem question="What if I am a working parent with zero free time?">
            That is exactly why The AIQ Playbook™ was created. This is NOT a 20-hour theoretical
            course you will never finish. It is a tactical, 10-minute-a-day system designed to
            seamlessly drop into your existing morning or bedtime routine with zero extra prep
            required.
          </FaqItem>
        </Reveal>

        <Reveal className="mt-16">
          <h3 className="heading-display text-center text-3xl sm:text-4xl">
            Subliminal Audio &amp; Bonus FAQ Section
          </h3>
          <p className="mt-4 text-center text-sm text-muted-foreground italic">
            Got questions specifically about the 5-Minute Audio Reset? Here is how to use it:
          </p>
          <div className="mt-8 space-y-4">
            <FaqItem question="Do I need to wear headphones for the audio?">
              Headphones are not strictly required, but they can enhance the subconscious
              effectiveness. You can also simply play it softly in the background.
            </FaqItem>
            <FaqItem question="How often should I listen to the audio?">
              It’s best to let it play daily for at least 15–30 minutes or more, depending on your
              schedule. Consistency is key!
            </FaqItem>
            <FaqItem question="Can I listen to the audio while doing other activities?">
              Yes, absolutely! You can listen while working, studying, or relaxing. Just avoid
              listening while driving or doing tasks that require 100% focus.
            </FaqItem>
          </div>
        </Reveal>

        <Reveal variant="zoom" className="mt-14 text-center">
          <a href={QUIZ_URL} target="_blank" rel="noopener noreferrer" className="btn-glow">
            👉 🔍 Take the Free 3-Minute Stewardship Diagnostic Quiz →
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- section 9 ---------- */

function FinalCta() {
  return (
    <section id="final" className="relative isolate overflow-hidden py-28 lg:py-40">
      <img
        src={natureWalk.url}
        alt=""
        loading="lazy"
        width={1600}
        height={1067}
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-surface-deep/85" />
      <div className="mx-auto max-w-4xl px-5 text-center">
        <Reveal>
          <blockquote className="heading-display text-gold text-4xl text-balance sm:text-6xl">
            "You can't out-parent a toxic environment. You have to architect a cleaner one."
          </blockquote>
        </Reveal>
        <Reveal delay={150}>
          <p className="mx-auto mt-10 max-w-2xl leading-relaxed text-foreground/85">
            Your child doesn’t need another nagging lecture or another rigid restriction. They
            need an environment engineered to quiet the digital noise so their brilliant, innate
            genius can finally surface.
          </p>
          <p className="mt-6 text-lg font-semibold text-foreground">
            One single payment. $47. The complete lifetime architecture for your family.
          </p>
        </Reveal>
        <Reveal variant="zoom" delay={300} className="mt-12">
          <Link to="/" hash="pricing-guarantee" className="btn-gold text-base sm:text-lg">
            👉 Yes! I Want The Genius Detox System Now ($47) →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
