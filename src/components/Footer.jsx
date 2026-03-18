import {
  footerFeatureCards,
  footerLinks,
  footerServices,
} from "../data/siteData";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[linear-gradient(180deg,#fffaf6_0%,#f2e7d6_100%)] text-ink transition-colors duration-300 dark:bg-none dark:bg-slate-950 dark:text-white"
    >
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-20 sm:px-8 sm:pt-24">
        <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(135deg,rgba(231,111,81,0.14),rgba(255,255,255,0.96)_45%,rgba(42,157,143,0.14))] p-5 shadow-glow sm:rounded-[2.25rem] sm:p-8 lg:p-10 dark:border-slate-800 dark:bg-none dark:bg-slate-900">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-coral">
                Footer Redesign
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-2xl font-semibold text-ink dark:text-white sm:text-4xl lg:text-5xl">
                End the page with a stronger brand impression and clearer contact
                path.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
                The old ending has been reworked into a real footer system with a
                high-impact CTA, quick navigation, service references, office details,
                and direct contact actions that feel much more complete.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <a
                  href="mailto:androwebstech@gmail.com"
                  className="w-full rounded-full bg-ink px-6 py-4 text-center text-sm font-semibold text-white transition hover:bg-slate-800 sm:w-auto sm:px-7 dark:bg-white dark:text-ink dark:hover:bg-slate-100"
                >
                  <span className="sm:hidden">Email Us</span>
                  <span className="hidden sm:inline">androwebstech@gmail.com</span>
                </a>
                <a
                  href="tel:+918539979236"
                  className="w-full rounded-full border border-slate-300 px-6 py-4 text-center text-sm font-semibold text-ink transition hover:bg-white sm:w-auto sm:px-7 dark:border-slate-700 dark:bg-slate-950/40 dark:text-white dark:hover:bg-slate-800"
                >
                  <span className="sm:hidden">Call Us</span>
                  <span className="hidden sm:inline">+91 8539979236</span>
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {footerFeatureCards.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.5rem] border border-slate-200 bg-white/75 p-4 shadow-sm backdrop-blur sm:p-5 dark:border-slate-800 dark:bg-slate-800/80"
                >
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-200">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-8 border-b border-slate-200 py-10 sm:grid-cols-2 xl:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] dark:border-slate-800">
          <div>
            <p className="font-display text-2xl font-semibold text-ink dark:text-white">
              AndroWebsTech
            </p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600 dark:text-slate-300">
              A software and digital growth agency helping startups and businesses
              launch better web experiences, mobile products, and conversion-ready brand
              systems.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-700 dark:text-slate-300">
              <a
                href="mailto:androwebstech@gmail.com"
                className="rounded-full border border-slate-200 px-4 py-2 transition hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
              >
                Email
              </a>
              <a
                href="tel:+918539979236"
                className="rounded-full border border-slate-200 px-4 py-2 transition hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
              >
                Call
              </a>
              <a
                href="#services"
                className="rounded-full border border-slate-200 px-4 py-2 transition hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
              >
                Services
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
              Navigation
            </p>
            <div className="mt-5 space-y-3 text-sm text-slate-700 dark:text-slate-300">
              {footerLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block transition hover:text-ink dark:hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
              Featured Services
            </p>
            <div className="mt-5 space-y-3 text-sm text-slate-700 dark:text-slate-300">
              {footerServices.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
              Contact Details
            </p>
            <div className="mt-5 space-y-3 text-sm leading-7 text-slate-700 dark:text-slate-300">
              <p>androwebstech@gmail.com</p>
              <p>+91 8539979236</p>
              <p>+91 6209704197</p>
              <p>Sitamarhi and Lucknow, India</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 py-6 text-center text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>Copyright 2026 AndroWebsTech. All rights reserved.</p>
          <p>Designed by Chandravan.</p>
        </div>
      </div>
    </footer>
  );
}
