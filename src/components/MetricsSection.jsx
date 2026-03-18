import { metrics } from "../data/siteData";

export default function MetricsSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-6 sm:px-8 sm:py-8">
      <div className="grid gap-4 rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-sm transition-colors duration-300 sm:rounded-[2rem] sm:p-6 sm:grid-cols-2 xl:grid-cols-4 dark:border-white/10 dark:bg-slate-900">
        {metrics.map((item) => (
          <div
            key={item.label}
            className="rounded-[1.5rem] bg-slate-50 p-4 transition-colors duration-300 sm:p-5 dark:bg-slate-800/80"
          >
            <p className="font-display text-3xl font-semibold text-ink dark:text-white sm:text-4xl">
              {item.value}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
