import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-full.png.asset.json";
import { Reveal } from "@/components/Reveal";
import { FaInstagram, FaLinkedinIn, FaThreads, FaTiktok, FaYoutube } from "react-icons/fa6";
import { INSTAGRAM_URL, LINKEDIN_URL, THREADS_URL, TIKTOK_URL, YOUTUBE_URL } from "@/lib/links";

const SOCIALS = [
  { label: "LinkedIn", href: LINKEDIN_URL, Icon: FaLinkedinIn },
  { label: "Threads", href: THREADS_URL, Icon: FaThreads },
  { label: "YouTube", href: YOUTUBE_URL, Icon: FaYoutube },
  { label: "Instagram", href: INSTAGRAM_URL, Icon: FaInstagram },
  { label: "TikTok", href: TIKTOK_URL, Icon: FaTiktok },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface-deep">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_50%_100%_at_50%_0%,var(--glow-gold),transparent_70%)] opacity-40"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16">
        <div className="grid grid-cols-1 items-center justify-items-center gap-8 md:grid-cols-3">
          <Reveal variant="zoom" className="md:justify-self-start">
            <img
              src={logo.url}
              alt="The Genius Detox — The AIQ Revolution. Founder, Angierain"
              width={700}
              height={1006}
              loading="lazy"
              className="h-56 w-auto"
            />
          </Reveal>
          <ul
            className="order-2 flex items-center gap-3 md:order-3 md:justify-self-end"
            aria-label="Social media"
          >
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex size-11 items-center justify-center rounded-full border border-border text-foreground/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-[0_0_18px_var(--glow-gold)]"
                >
                  <Icon aria-hidden className="size-5" />
                </a>
              </li>
            ))}
          </ul>
          <nav className="order-3 flex items-center gap-8 text-sm md:order-2" aria-label="Footer">
            <Link to="/" className="text-foreground/80 transition-colors hover:text-primary">
              Home
            </Link>
            <span aria-hidden className="h-4 w-px bg-border" />
            <Link to="/about" className="text-foreground/80 transition-colors hover:text-primary">
              About
            </Link>
          </nav>
        </div>
        <p className="mx-auto max-w-2xl text-center text-xs leading-relaxed text-muted-foreground">
          © 2026 The AIQ Revolution. All rights reserved. Published by The Genius Detox™ &amp; The
          AIQ Revolution™. Founder, Angierain
        </p>
      </div>
    </footer>
  );
}
