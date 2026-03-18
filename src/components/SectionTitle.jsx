export default function SectionTitle({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "dark",
}) {
  const alignment = align === "center" ? "mx-auto text-center" : "";
  const titleColor = tone === "light" ? "text-white" : "text-ink dark:text-white";
  const textColor =
    tone === "light" ? "text-white/70" : "text-slate-600 dark:text-slate-300";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-coral sm:text-sm sm:tracking-[0.28em]">
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-display text-2xl font-semibold leading-tight sm:mt-4 sm:text-3xl lg:text-4xl ${titleColor}`}
      >
        {title}
      </h2>
      <p className={`mt-3 text-sm leading-7 sm:mt-4 sm:text-base ${textColor}`}>{text}</p>
    </div>
  );
}
