import { useState } from "react";
import { faqStats, faqs } from "../data/siteData";

function FaqItem({ item, index, isActive, onToggle }) {
  return (
    <article
      className={`overflow-hidden rounded-[1.75rem] border transition ${
        isActive
          ? "border-coral/40 bg-white text-ink shadow-glow dark:border-coral/40 dark:bg-slate-900 dark:text-white"
          : "border-slate-200 bg-white text-ink shadow-sm dark:border-slate-800 dark:bg-slate-900/80 dark:text-white"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start gap-3 p-5 text-left sm:gap-4 sm:p-7"
        aria-expanded={isActive}
      >
        <span
          className={`mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
            isActive
              ? "bg-coral text-white"
              : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-100"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="flex-1">
          <span className="block font-display text-lg font-semibold sm:text-2xl">
            {item.question}
          </span>
          <span
            className={`mt-2 block text-sm ${
              isActive
                ? "text-slate-500 dark:text-slate-400"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            Click to {isActive ? "collapse" : "expand"} this answer
          </span>
        </span>

        <span
          className={`mt-1 text-3xl leading-none transition-transform ${
            isActive ? "rotate-45 text-coral" : "text-slate-400 dark:text-slate-300"
          }`}
        >
          +
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ease-out ${
          isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`px-5 pb-5 sm:px-7 sm:pb-7 ${
              isActive
                ? "text-slate-600 dark:text-slate-300"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <div className="ml-[3.25rem] border-l border-slate-200 pl-4 sm:ml-[3.75rem] sm:pl-5 dark:border-slate-700">
              <p className="text-sm leading-7 sm:text-base">{item.answer}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FaqSection() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#fffaf4_0%,#f6efe4_100%)] py-20 text-ink transition-colors duration-300 sm:py-24 dark:bg-none dark:bg-slate-950 dark:text-white">
      <div className="absolute inset-0 dark:bg-[radial-gradient(circle_at_top_left,rgba(231,111,81,0.12),transparent_26%),radial-gradient(circle_at_85%_15%,rgba(217,164,65,0.10),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(42,157,143,0.10),transparent_24%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-coral">
            FAQ
          </p>
          <h2 className="mt-4 max-w-xl font-display text-4xl font-semibold text-ink dark:text-white sm:text-5xl">
            Answers that feel clearer, calmer, and more premium.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300">
            Instead of plain cards, the FAQ now works like a guided conversation. It
            helps potential clients scan quickly, open what matters, and move toward
            contact with more confidence.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {faqStats.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/85"
              >
                <p className="text-sm uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>
                <p className="mt-3 text-lg font-semibold text-ink dark:text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-[1.5rem] border border-slate-200 bg-white/85 p-5 shadow-sm backdrop-blur sm:rounded-[1.75rem] sm:p-6 dark:border-slate-800 dark:bg-slate-900/85">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
              Need a direct answer?
            </p>
            <p className="mt-3 text-lg font-semibold text-ink dark:text-white">
              Talk to the team about your exact scope and timeline.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:androwebstech@gmail.com"
                className="w-full rounded-full bg-ink px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-800 sm:w-auto dark:bg-white dark:text-ink dark:hover:bg-slate-100"
              >
                Email Us
              </a>
              <a
                href="tel:+918539979236"
                className="w-full rounded-full border border-slate-300 px-5 py-3 text-center text-sm font-semibold text-ink transition hover:bg-white sm:w-auto dark:border-slate-700 dark:bg-slate-950/40 dark:text-white dark:hover:bg-slate-900"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {faqs.map((item, index) => {
            const isActive = activeFaq === index;

            return (
              <FaqItem
                key={item.question}
                item={item}
                index={index}
                isActive={isActive}
                onToggle={() => setActiveFaq(isActive ? -1 : index)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
