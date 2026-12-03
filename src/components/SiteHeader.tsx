import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import emblem from "@/assets/logo-emblem.png.asset.json";
import { cn } from "@/lib/utils";

const linkClass =
  "relative flex h-full items-center px-1 text-sm text-foreground/85 transition-colors hover:text-primary";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-border bg-surface-deep/90 backdrop-blur-md transition-all duration-500",
        scrolled ? "h-16 shadow-[0_10px_40px_-20px_var(--glow-gold)]" : "h-20",
      )}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-5">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={emblem.url}
            alt=""
            width={46}
            height={72}
            className={cn("w-auto transition-all duration-500", scrolled ? "h-10" : "h-12")}
          />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="heading-display text-gold truncate text-2xl">The Genius Detox</span>
            <span className="mt-1 truncate text-[0.6rem] tracking-[0.28em] text-muted-foreground uppercase">
              The AIQ Revolution
            </span>
          </span>
        </Link>

        <nav className="hidden h-full items-center gap-9 md:flex" aria-label="Main">
          <NavLink to="/" label="Home" />
          <NavLink to="/about" label="About" />
          <Link to="/" hash="pricing" className="btn-glow py-2.5!">
            Get The Genius Detox™
          </Link>
        </nav>

        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center rounded-full border border-border text-primary md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        className={cn(
          "grid overflow-hidden border-b border-border bg-surface-deep transition-[grid-template-rows,opacity] duration-500 md:hidden",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] border-transparent opacity-0",
        )}
      >
        <nav className="min-h-0" aria-label="Mobile" {...(open ? {} : { inert: true })}>
          <div className="flex flex-col gap-1 px-5 py-5">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-foreground/85"
              activeOptions={{ exact: true, includeHash: false }}
              activeProps={{ className: "text-primary bg-accent" }}
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-foreground/85"
              activeProps={{ className: "text-primary bg-accent" }}
            >
              About
            </Link>
            <Link to="/" hash="pricing" onClick={() => setOpen(false)} className="btn-glow mt-3">
              Get The Genius Detox™
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

function NavLink({ to, label }: { to: "/" | "/about"; label: string }) {
  return (
    <Link
      to={to}
      className={linkClass}
      activeOptions={{ exact: true, includeHash: false }}
      activeProps={{ "data-active": "true", className: "text-primary" }}
    >
      {({ isActive }) => (
        <>
          {label}
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-x-[-14px] bottom-0 h-5 bg-[radial-gradient(ellipse_at_50%_100%,var(--glow-gold),transparent_70%)] transition-opacity duration-500",
              isActive ? "opacity-100" : "opacity-0",
            )}
          />
        </>
      )}
    </Link>
  );
}
