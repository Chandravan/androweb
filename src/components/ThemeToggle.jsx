export default function ThemeToggle({ theme, onToggleTheme }) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={onToggleTheme}
      className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white/85 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-white/20"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          isDark ? "bg-gold shadow-[0_0_12px_rgba(217,164,65,0.9)]" : "bg-ink"
        }`}
      />
      <span className="sm:hidden">{isDark ? "Light" : "Dark"}</span>
      <span className="hidden sm:inline">
        {isDark ? "Switch to light" : "Switch to dark"}
      </span>
    </button>
  );
}
