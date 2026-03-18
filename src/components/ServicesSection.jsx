import { services } from "../data/siteData";
import SectionTitle from "./SectionTitle";

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 transition-colors duration-300 sm:py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Our Services"
          title="A clearer, stronger service showcase for the agency."
          text="The new layout turns the long service list into a card-based system that is easier to scan on desktop and mobile while still preserving every core offering from the original site."
        />

        <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {services.map((service, index) => (
            <article
              key={service.id}
              className={`h-full rounded-[1.75rem] border p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-glow sm:rounded-[2rem] sm:p-7 ${
                index % 3 === 0
                  ? "border-coral/20 bg-coral/5 dark:border-coral/30 dark:bg-coral/10"
                  : index % 3 === 1
                    ? "border-teal/20 bg-teal/5 dark:border-teal/30 dark:bg-teal/10"
                    : "border-gold/20 bg-gold/5 dark:border-gold/30 dark:bg-gold/10"
              }`}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                {service.id}
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink dark:text-white sm:text-2xl">
                {service.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
