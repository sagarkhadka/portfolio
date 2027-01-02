import { ArrowUpRight } from "lucide-react";

export function Header() {
  return (
    <header className="portfolio-header mx-auto w-full max-w-6xl px-6 pt-5 sm:px-8 sm:pt-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ui-border pb-4">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 text-foreground"
        >
          <span className="brand-mark" aria-hidden="true" />
          <span className="font-sans text-sm font-semibold">Sagar Khadka</span>
          <span className="hidden font-mono text-xs text-subtle-foreground sm:inline">
            · Kathmandu, NP
          </span>
        </a>
        <nav
          aria-label="Main navigation"
          className="flex gap-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:gap-6 sm:text-xs"
        >
          <a className="transition-colors hover:text-foreground" href="#work">
            Work
          </a>
          <a className="transition-colors hover:text-foreground" href="#craft">
            Craft
          </a>
          <a
            className="transition-colors hover:text-foreground"
            href="#experience"
          >
            Experience
          </a>
          <a className="transition-colors hover:text-accent" href="#contact">
            Contact <ArrowUpRight className="ml-0.5 inline size-3" />
          </a>
        </nav>
      </div>
    </header>
  );
}
