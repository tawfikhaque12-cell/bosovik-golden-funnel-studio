import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-full.png.asset.json";
import { Reveal } from "@/components/Reveal";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface-deep">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_50%_100%_at_50%_0%,var(--glow-gold),transparent_70%)] opacity-40"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 py-16 text-center">
        <Reveal variant="zoom">
          <img
            src={logo.url}
            alt="The Genius Detox — The AIQ Revolution. Founder, Angierain"
            width={700}
            height={1006}
            loading="lazy"
            className="h-56 w-auto"
          />
        </Reveal>
        <nav className="flex items-center gap-8 text-sm" aria-label="Footer">
          <Link to="/" className="text-foreground/80 transition-colors hover:text-primary">
            Home
          </Link>
          <span aria-hidden className="h-4 w-px bg-border" />
          <Link to="/about" className="text-foreground/80 transition-colors hover:text-primary">
            About
          </Link>
        </nav>
        <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground">
          © 2026 The AIQ Revolution. All rights reserved. Published by The Genius Detox™ &amp; The
          AIQ Revolution™. Founder, Angierain
        </p>
      </div>
    </footer>
  );
}
