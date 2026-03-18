import { aboutCards } from "../data/siteData";
import SectionTitle from "./SectionTitle";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10"
    >
      <SectionTitle
        eyebrow="About Us"
        title="We make creativity work for your brand, product, and growth goals."
        text="The original website speaks clearly about trust, creativity, and software expertise. This redesign keeps that message, but presents it in a way that feels more premium, more readable, and more conversion-focused."
      />

      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        {aboutCards.map((item) => (
          <div
            key={item.title}
            className="h-full rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition-colors duration-300 sm:rounded-[1.75rem] sm:p-6 dark:border-white/10 dark:bg-slate-900"
          >
            <h3 className="font-display text-xl font-semibold text-ink dark:text-white">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
