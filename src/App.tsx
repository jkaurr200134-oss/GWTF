import { useEffect, useLayoutEffect, useState } from "react";
import { Contact, Footer } from "./contact";
import { navigation } from "./content";
import {
  Faq,
  Hero,
  Introduction,
  PrintVsWeb,
  ReferralScenario,
  Services,
  WebsiteComparison,
  WhatsIncluded,
  WhoBenefits,
  WhyItMatters,
  WhyUs,
} from "./sections";
import { Header, type SectionId } from "./ui";

export default function App() {
  const [active, setActive] = useState<SectionId>("home");
  const [scrolled, setScrolled] = useState(false);

  useLayoutEffect(() => {
    const hash = window.location.hash;
    const section = document.getElementById(hash.slice(1));
    if (!section) return;

    // The section may not exist when the browser first resolves the URL fragment.
    const scrollToSection = () =>
      section.scrollIntoView({ behavior: "instant" });
    scrollToSection();
    const initialPosition = window.scrollY;
    let mounted = true;
    void document.fonts.ready.then(() => {
      if (
        mounted &&
        location.hash === hash &&
        Math.abs(window.scrollY - initialPosition) < 2
      ) {
        scrollToSection();
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const sections = navigation.map(({ id }) => ({
      id,
      element: document.getElementById(id),
    }));
    let frame = 0;

    function updateSection() {
      frame = 0;
      const marker = Math.max(140, window.innerHeight * 0.27);
      let current: SectionId = "home";
      for (const { id, element } of sections) {
        if (element && element.getBoundingClientRect().top <= marker)
          current = id;
      }
      setScrolled(window.scrollY > 18);
      setActive(current);
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(updateSection);
    }

    updateSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    if (
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      reveals.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.classList.add("is-visible");
          observer.unobserve(target);
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" },
    );

    reveals.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.8) {
        element.classList.add("is-visible");
      } else {
        observer.observe(element);
      }
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-cream">
      <div className="grain-overlay" aria-hidden="true" />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-[100] focus:rounded-full focus:bg-sea focus:px-5 focus:py-3 focus:text-cream"
      >
        Skip to content
      </a>
      <Header active={active} scrolled={scrolled} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Introduction />
        <WhyItMatters />
        <WebsiteComparison />
        <WhatsIncluded />
        <WhoBenefits />
        <PrintVsWeb />
        <Services />
        <WhyUs />
        <ReferralScenario />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
