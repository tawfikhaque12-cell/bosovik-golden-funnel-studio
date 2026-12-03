import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Quote } from "lucide-react";
import type { CSSProperties } from "react";

import founderSpeaking from "@/assets/founder-speaking.jpg.asset.json";
import founderBooks from "@/assets/founder-books.jpg.asset.json";
import { Reveal } from "@/components/Reveal";
import { AMAZON_BOOK_URL } from "@/lib/links";

const TITLE = "About Angierain — The Genius Detox™ & The AIQ Revolution";
const DESCRIPTION =
  "I’ve raised three children — now 18, 20, and 22 — through every emotional storm, digital shift, and hormonal phase. What I teach isn’t theory. It’s what survived the real world.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const QUOTES = [
  "“If your parenting method only works on kids under 10, it’s not a method, it’s a moment.”",
  "“Raising children is easy. Raising adults starts with reprogramming their emotional architecture.”",
  "“Happy moments don’t build resilience. Systems do.”",
  "“My children are my proof, not my props.”",
  "“I respect every parent sharing their journey online but parenting isn’t a performance. It’s a design challenge. My work focuses on the neuroscience and emotional systems that make that design last.”",
];

function About() {
  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative animate-rise-in">
            <span
              aria-hidden
              className="ghost-word absolute -top-14 -left-8 -z-10 text-[7rem] sm:text-[12rem]"
            >
              Angierain
            </span>
            <div
              aria-hidden
              className="absolute -inset-4 -z-10 rounded-[2rem] border border-primary/25"
            />
            <div className="overflow-hidden rounded-2xl">
              <img
                src={founderSpeaking.url}
                alt="Angierain speaking into a microphone in front of The Genius Detox logo"
                fetchPriority="high"
                width={1400}
                height={1120}
                className="animate-slow-zoom aspect-[5/4] w-full object-cover"
              />
            </div>
          </div>
          <div>
            <p
              className="animate-rise-in mb-5 text-xs font-medium tracking-[0.3em] text-primary uppercase"
              style={{ "--delay": "150ms" } as CSSProperties}
            >
              Founder, Angierain
            </p>
            <h1
              className="heading-display animate-rise-in text-4xl text-balance sm:text-5xl lg:text-[3.4rem]"
              style={{ "--delay": "300ms" } as CSSProperties}
            >
              I don’t just teach parenting. I’ve lived every stage, refined the science behind it,
              and built a system that raises emotionally intelligent, future-ready adults.”
            </h1>
            <span
              aria-hidden
              className="animate-rise-in mt-6 block h-0.5 w-24 bg-[image:var(--gradient-gold)]"
              style={{ "--delay": "450ms" } as CSSProperties}
            />
            <div
              className="animate-rise-in mt-8 space-y-5 leading-relaxed text-muted-foreground"
              style={{ "--delay": "550ms" } as CSSProperties}
            >
              <p>
                The internet is full of ‘happy parenting coaches’ showing perfect mornings and
                smiling toddlers.
              </p>
              <p>
                But what happens when the cameras turn off. When your child is 17, not 7? When
                real identity, confidence, and purpose are tested?
              </p>
              <p>
                I’ve raised three children — now 18, 20, and 22 — through every emotional storm,
                digital shift, and hormonal phase. Not perfectly, but consciously.
              </p>
              <p className="text-lg font-semibold text-foreground">
                What I teach isn’t theory. It’s what survived the real world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="relative bg-surface-deep py-24 lg:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <Reveal>
            <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
              Most coaches teach harmony. I teach architecture — how to design emotional,
              cognitive, and hormonal balance into your family’s daily rhythm through The AIQ
              Revolution and The Genius Detox™, so your children don’t just behave well, they
              become well.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-12 text-muted-foreground">
              Before you join another ‘feel-good’ class, ask this:
            </p>
            <p className="heading-display text-gold mt-5 text-4xl text-balance sm:text-6xl">
              Does this coach’s system still work when their children become adults?
            </p>
            <p className="mt-8 text-muted-foreground">
              If not — maybe it’s time for a model that truly grows with your family.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-5">
          <Reveal className="relative rounded-3xl border border-border bg-card p-8 sm:p-14">
            <span
              aria-hidden
              className="absolute -top-7 left-8 grid size-14 place-items-center rounded-full bg-[image:var(--gradient-gold)] text-primary-foreground shadow-[0_0_40px_-8px_var(--glow-gold)]"
            >
              <Quote className="size-6 fill-current" />
            </span>
            <div className="space-y-6 leading-relaxed text-foreground/85">
              <p>
                "Like many parents, I stared at the modern educational landscape and felt a deep
                sense of unease. I watched children drowning under the heavy, outdated weight of
                traditional academic pressure, while alternative 'gentle' trends often left them
                fragile and unequipped for the real world.
              </p>
              <p className="heading-display text-gold text-3xl sm:text-4xl">
                I knew there had to be a third path.
              </p>
              <p>
                As an educational strategist, author, and a mother who navigated the trenches of
                raising three children into thriving adulthood (18, 20, 22), I realized that the
                real battle wasn’t about managing children’s behavior, it was about clearing the
                toxic digital and cognitive clutter in their environment.
              </p>
              <p className="font-semibold text-foreground">
                That realization became The Genius Detox™ framework.
              </p>
              <p>
                I didn’t build this in a corporate lab. I built it in my own home, through
                sleepless nights, teenage identity shifts, and the relentless evolution of the AI
                era. Today, through The AIQ Revolution, my mission is to give parents the exact
                architectural roadmap I wish I had: a system that awakens the seven inner geniuses
                in every child, replacing anxiety with unshakeable emotional resilience."
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quotes */}
      <section className="relative bg-surface-deep py-24 lg:py-28">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2">
          {QUOTES.map((quote, i) => (
            <Reveal
              key={quote}
              delay={(i % 2) * 120}
              variant={i % 2 === 0 ? "left" : "right"}
              className={i === QUOTES.length - 1 ? "md:col-span-2" : ""}
            >
              <blockquote className="h-full rounded-2xl border border-border bg-card p-8 font-serif text-2xl leading-snug text-foreground italic transition-all duration-500 hover:-translate-y-1 hover:border-primary/60 sm:text-3xl">
                {quote}
              </blockquote>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Book */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto grid max-w-5xl items-center gap-14 px-5 md:grid-cols-[0.75fr_1.25fr]">
          <Reveal variant="left" className="relative mx-auto w-full max-w-xs">
            <div
              aria-hidden
              className="absolute -inset-4 -z-10 rounded-[2rem] border border-primary/25"
            />
            <div className="overflow-hidden rounded-2xl">
              <img
                src={founderBooks.url}
                alt="Angierain holding her books Future-Proof Your Child and The Genius Detox"
                loading="lazy"
                width={485}
                height={1080}
                className="aspect-[485/1080] w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
          </Reveal>
          <Reveal variant="right" className="relative">
            <span
              aria-hidden
              className="ghost-word absolute -top-16 -left-2 -z-10 text-[6rem] sm:text-[9rem]"
            >
              Future-Proof
            </span>
            <h2 className="heading-display text-4xl text-balance sm:text-6xl">
              Read <em className="text-gold">Future-Proof Your Child</em> on Amazon
            </h2>
            <span aria-hidden className="mt-5 block h-0.5 w-24 bg-[image:var(--gradient-gold)]" />
            <p className="mt-8 leading-relaxed text-muted-foreground">
              Want a practical roadmap for raising adaptable, resilient kids who can think
              independently in an AI-driven world? Grab your copy of my published book,{" "}
              <em>Future-Proof Your Child</em>, available now on Amazon.
            </p>
            <a
              href={AMAZON_BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-10"
            >
              👉 Get Your Copy on Amazon
              <ArrowRight className="size-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
