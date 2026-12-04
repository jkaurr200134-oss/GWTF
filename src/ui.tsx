import { ArrowUpRight, ChevronRight, Menu, X } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ENQUIRY_URL, navigation, newTab } from "./content";

export type SectionId = (typeof navigation)[number]["id"];

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      className={`reveal ${className}`}
      style={
        delay
          ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}

export function Handwritten({
  children,
  sea = false,
}: {
  children: ReactNode;
  sea?: boolean;
}) {
  return (
    <span className={`hand-accent ${sea ? "hand-sea" : ""}`}>{children}</span>
  );
}

export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`squiggle ${className}`}
      viewBox="0 0 120 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 8C14 1 22 11 33 6c11-5 18 4 29-1s20 5 31 0 18 2 25 4"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  const centered = align === "center";
  return (
    <Reveal className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      <span className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
        {eyebrow}
      </span>
      <h2 className={`section-title mt-6 ${light ? "text-cream" : "text-ink"}`}>
        {title}
      </h2>
      {copy && (
        <p
          className={`soft-copy mt-6 max-w-2xl ${centered ? "mx-auto" : ""} ${light ? "text-cream/70" : ""}`}
        >
          {copy}
        </p>
      )}
    </Reveal>
  );
}

export function BrandLink({
  light = false,
  compact = false,
}: {
  light?: boolean;
  compact?: boolean;
}) {
  return (
    <a
      href="#home"
      className="flex w-fit items-center gap-3"
      aria-label="Grow with the Flow Media home"
    >
      <span
        className={`grid shrink-0 place-items-center rounded-[1rem] bg-sea text-cream shadow-[0_10px_24px_-14px_rgba(23,72,61,0.8)] ${compact ? "h-10 w-10" : "h-11 w-11"}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8">
          <path
            d="M7 25.5c5.2-8.5 9.2 6.3 14.4-1.2 3.1-4.5 6.6-6.9 11.6-6.1"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M8.5 15.8c3.1-4 6.1-4.9 9.3-2.6 2.5 1.8 3.9 4.7 6.2 4.4 2.4-.3 3.4-3.1 7.7-3.1"
            stroke="#ffb7b2"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="29.5" cy="27.5" r="2.1" fill="#e7c77a" />
        </svg>
      </span>
      <span
        className={`font-semibold tracking-[-0.035em] ${compact ? "text-[0.98rem]" : "text-[1.05rem]"} ${light ? "text-cream" : "text-ink"}`}
      >
        Grow with the Flow{" "}
        <span
          className={`inline-block rounded-full px-2 py-1 text-[0.62rem] font-bold uppercase leading-none tracking-[0.16em] ${light ? "bg-cream/12 text-coral" : "bg-sage text-sea"}`}
        >
          Media
        </span>
      </span>
    </a>
  );
}

export function Header({
  active,
  scrolled,
}: {
  active: SectionId;
  scrolled: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    }

    const desktop = window.matchMedia("(min-width: 1024px)");
    function closeOnDesktop() {
      if (desktop.matches) setMenuOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || menuOpen ? "border-b border-ink/8 bg-cream/88 py-3 shadow-[0_12px_30px_-26px_rgba(41,37,36,0.8)] backdrop-blur-xl" : "border-b border-transparent bg-cream/55 py-4 backdrop-blur-md"}`}
    >
      <div className="shell flex items-center justify-between gap-4">
        <BrandLink compact />
        <nav
          className="hidden items-center gap-6 lg:flex xl:gap-7"
          aria-label="Primary navigation"
        >
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link ${active === id ? "is-active" : ""}`}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={ENQUIRY_URL}
            {...newTab}
            className="header-action btn btn-primary min-h-[2.9rem] px-5 py-2 text-[0.82rem]"
          >
            Build My Website <ArrowUpRight size={16} strokeWidth={2} />
          </a>
          <button
            ref={menuButton}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white/70 text-ink transition hover:bg-white lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <div id="mobile-menu" hidden={!menuOpen} className="lg:hidden">
        <nav
          className="mobile-nav shell mt-4 flex flex-col gap-1 rounded-[2rem] border border-ink/8 bg-white/95 p-3 shadow-[0_20px_50px_-30px_rgba(23,72,61,0.6)]"
          aria-label="Mobile navigation"
        >
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-ink transition hover:bg-sage-soft"
              aria-current={active === id ? "location" : undefined}
            >
              {label} <ChevronRight size={17} className="text-sea" />
            </a>
          ))}
          <a
            href={ENQUIRY_URL}
            {...newTab}
            onClick={() => setMenuOpen(false)}
            className="btn btn-primary mt-2 w-full"
          >
            Build My Website <ArrowUpRight size={17} />
          </a>
        </nav>
      </div>
    </header>
  );
}
