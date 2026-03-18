import { industries } from "../data/siteData";
import SectionTitle from "./SectionTitle";

export default function IndustriesSection() {
  return (
    <section id="industries" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
      <SectionTitle
        eyebrow="Industries"
        title="Built to speak to multiple industries without looking crowded."
        text="The existing site mentions work across many business types. Here, those industries are grouped into a balanced visual grid so the breadth feels impressive instead of overwhelming."
        align="center"
      />

      <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {industries.map((industry) => (
          <div
            key={industry}
            className="group h-full rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:border-ink hover:bg-ink sm:rounded-[1.75rem] sm:p-6 dark:border-white/10 dark:bg-slate-900 dark:hover:border-white/20 dark:hover:bg-slate-800"
          >
            <p className="text-lg font-semibold text-ink transition group-hover:text-white dark:text-white">
              {industry}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-500 transition group-hover:text-white/70 dark:text-slate-300">
              Tailored digital solutions shaped around business workflows, users, and
              growth goals.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
