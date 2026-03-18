import { heroHighlights } from "../data/siteData";

const heroStats = [
  { value: "55+", label: "launches delivered" },
  { value: "50+", label: "brands supported" },
  { value: "24h", label: "average response time" },
];

const deliveryFlow = ["Discover", "Design", "Build", "Grow"];

export default function HeroSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14 lg:pt-20">
      <div className="relative">
        <div className="absolute -left-6 top-16 hidden h-28 w-28 rounded-full bg-coral/20 blur-3xl sm:block" />
        <div className="absolute left-24 top-56 hidden h-24 w-24 rounded-full bg-gold/20 blur-3xl lg:block" />

        <div className="relative">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-coral/20 bg-white/85 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur sm:px-4 sm:text-sm dark:border-coral/30 dark:bg-slate-900/80 dark:text-slate-200">
            <span className="h-2.5 w-2.5 rounded-full bg-coral" />
            Design-led development for startups and growing businesses
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-[1.02] text-ink dark:text-white sm:mt-8 sm:text-5xl lg:text-6xl xl:text-[4.4rem]">
            Websites and apps that
            <span className="mt-2 block text-coral">look sharp, feel modern, and sell your value fast.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">
            AndroWebsTech helps founders and established brands turn rough ideas into
            launch-ready digital products with stronger UI, clearer messaging, and
            practical product execution.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#contact"
              className="w-full rounded-full bg-coral px-6 py-4 text-center text-sm font-semibold text-white transition hover:bg-orange-600 sm:w-auto sm:px-7"
            >
              Book a Free Consultation
            </a>
            <a
              href="#services"
              className="w-full rounded-full border border-slate-300 bg-white/70 px-6 py-4 text-center text-sm font-semibold text-ink transition hover:border-ink hover:bg-white sm:w-auto sm:px-7 dark:border-white/15 dark:bg-slate-900/60 dark:text-white dark:hover:border-white/40 dark:hover:bg-slate-900"
            >
              See What We Build
            </a>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-3 text-sm text-slate-600 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
              <span className="h-2.5 w-2.5 rounded-full bg-teal" />
              Usually reply within 24 hours
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-3">
            {heroStats.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur transition-colors duration-300 sm:p-5 dark:border-slate-800 dark:bg-slate-900/75"
              >
                <p className="font-display text-3xl font-semibold text-ink dark:text-white">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative lg:justify-self-end">
        <div className="absolute -right-2 top-8 hidden h-28 w-28 rounded-full bg-teal/20 blur-3xl sm:block" />
        <div className="absolute -left-4 bottom-10 hidden h-24 w-24 rounded-full bg-coral/20 blur-3xl sm:block" />

        <div className="relative rounded-[2rem] border border-slate-200 bg-white/75 p-4 shadow-glow backdrop-blur sm:p-5 dark:border-slate-800 dark:bg-slate-900/75">
          <div className="grid gap-4">
            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/80">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-coral">
                    Studio Snapshot
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold text-ink dark:text-white">
                    Digital products with structure, not guesswork
                  </p>
                </div>
                <div className="w-fit rounded-full border border-slate-200 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  Since 2020
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[1.75rem] bg-ink p-5 text-white sm:p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(231,111,81,0.26),transparent_28%),radial-gradient(circle_at_85%_18%,rgba(42,157,143,0.22),transparent_24%),linear-gradient(160deg,#0f172a,#111827)]" />
              <div className="relative">
                <p className="text-xs uppercase tracking-[0.24em] text-white/60">
                  What you can expect
                </p>
                <p className="mt-3 max-w-md font-display text-2xl font-semibold sm:text-[2rem]">
                  Strategy, interface clarity, and launch momentum in one workflow.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {heroHighlights.map((item) => (
                    <div
                      key={item}
                      className="rounded-[1.25rem] border border-white/10 bg-white/10 p-4 backdrop-blur"
                    >
                      <p className="text-sm leading-6 text-white/85">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/5 p-4 sm:p-5">
                  <div className="flex flex-wrap gap-2">
                    {deliveryFlow.map((step) => (
                      <span
                        key={step}
                        className="rounded-full border border-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/70"
                      >
                        {step}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-7 text-white/75">
                    We help shape the roadmap first, then design and build around real
                    business goals so the final product feels aligned from day one.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/80">
                <p className="text-sm uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                  Best for
                </p>
                <p className="mt-3 text-base font-semibold leading-7 text-ink dark:text-white">
                  Startups launching fast, service brands upgrading online, and teams
                  that need cleaner product direction.
                </p>
              </div>

              <div className="rounded-[1.5rem] border border-coral/20 bg-coral/5 p-5 dark:border-coral/30 dark:bg-coral/10">
                <p className="text-sm uppercase tracking-[0.22em] text-slate-500 dark:text-slate-300">
                  Core promise
                </p>
                <p className="mt-3 text-base font-semibold leading-7 text-ink dark:text-white">
                  Better first impression, better user journey, better conversion path.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
