import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header({ theme, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen((currentState) => !currentState);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="mx-auto max-w-7xl px-5 pt-5 sm:px-8 sm:pt-6">
      <nav className="rounded-[1.75rem] border border-white/60 bg-white/70 px-4 py-4 shadow-glow backdrop-blur transition-colors duration-300 sm:px-5 dark:border-white/10 dark:bg-slate-900/75">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate font-display text-base font-semibold tracking-wide text-ink dark:text-white sm:text-lg">
              AndroWebsTech
            </p>
            <p className="text-[10px] uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400 sm:text-xs sm:tracking-[0.32em]">
              Software Agency
            </p>
          </div>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-700 dark:text-slate-200 md:flex">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="transition hover:text-coral">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />

            <a
              href="#contact"
              className="hidden rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 md:inline-flex"
            >
              Get a Quote
            </a>

            <button
              type="button"
              onClick={handleMenuToggle}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-slate-400 dark:border-white/10 dark:text-white dark:hover:border-white/20 md:hidden"
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <span className="text-lg leading-none">{isMenuOpen ? "x" : "+"}</span>
            </button>
          </div>
        </div>

        <div
          className={`grid transition-all duration-300 ease-out md:hidden ${
            isMenuOpen ? "mt-4 grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="grid gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-2xl border border-transparent bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-coral/20 hover:bg-white dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-coral/30 dark:hover:bg-slate-800"
                >
                  {link.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={closeMenu}
                className="rounded-2xl bg-ink px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                Get a Quote
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
