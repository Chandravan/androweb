import { consultationItems } from "../data/siteData";

export default function ConsultationSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
      <div className="grid gap-8 rounded-[1.75rem] bg-white p-5 shadow-glow transition-colors duration-300 sm:rounded-[2rem] sm:p-8 dark:bg-slate-900 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-coral">
            Technology Consultation
          </p>
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink dark:text-white sm:text-3xl lg:text-4xl">
            Help founders choose the right stack, roadmap, and execution path.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300">
            This section is rebuilt as a focused pitch for consultation, highlighting
            solution planning, architecture advice, and product direction rather than
            leaving it as a plain paragraph block.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {consultationItems.map((item) => (
            <div
              key={item}
              className="rounded-[1.5rem] bg-slate-50 p-4 transition-colors duration-300 sm:p-5 dark:bg-slate-800/80"
            >
              <p className="font-semibold text-ink dark:text-white">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
