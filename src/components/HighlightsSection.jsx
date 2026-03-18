import { highlights } from "../data/siteData";
import SectionTitle from "./SectionTitle";

export default function HighlightsSection() {
  return (
    <section className="bg-white py-20 text-ink transition-colors duration-300 sm:py-24 dark:bg-slate-900 dark:text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <SectionTitle
          eyebrow="Highlights"
          title="A stronger trust layer with media mentions and ecosystem visibility."
          text="The old site includes local press and event highlights. In the redesign, those moments become proof points that support the brand story and add credibility."
        />

        <div className="grid gap-4 sm:gap-5">
          {highlights.map((item) => (
            <div
              key={item}
              className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 transition-colors duration-300 sm:rounded-[1.75rem] sm:p-6 dark:border-white/5 dark:bg-white/[0.03]"
            >
              <p className="text-lg font-semibold text-ink dark:text-white">{item}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-white/70">
                Positioned as part of the brand narrative to show local recognition,
                community participation, and founder visibility.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
