import { useEffect, useState } from "react";
import AboutSection from "./components/AboutSection";
import ConsultationSection from "./components/ConsultationSection";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import HighlightsSection from "./components/HighlightsSection";
import IndustriesSection from "./components/IndustriesSection";
import MetricsSection from "./components/MetricsSection";
import ServicesSection from "./components/ServicesSection";

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") {
      return "light";
    }

    const savedTheme = window.localStorage.getItem("theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="min-h-screen overflow-x-clip bg-canvas text-ink transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <div className="absolute inset-x-0 top-0 -z-10 h-[34rem] bg-mesh opacity-90 transition-opacity duration-300 sm:h-[42rem] dark:opacity-40" />

      <Header
        theme={theme}
        onToggleTheme={() =>
          setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"))
        }
      />

      <main>
        <HeroSection />
        <MetricsSection />
        <AboutSection />
        <ServicesSection />
        <IndustriesSection />
        <HighlightsSection />
        <ConsultationSection />
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
