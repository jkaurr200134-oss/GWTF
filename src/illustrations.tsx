import type { ReactNode } from "react";
import {
  Mail,
  MessageCircle,
  Phone,
  Search,
  Share2,
  ShieldCheck,
  Star,
} from "lucide-react";
import qrImage from "./assets/website-qr.svg";

type FrameProps = { children: ReactNode; className?: string };

function PreviewAction({
  icon,
  label,
  dark = false,
}: {
  icon: ReactNode;
  label: string;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.58rem] font-semibold ${dark ? "bg-sea text-cream" : "border border-ink/10 bg-white text-deepsea"}`}
    >
      {icon}
      {label}
    </span>
  );
}

export function ExampleWebsite({
  variant,
}: {
  variant: "desktop" | "tablet" | "phone";
}) {
  const isPhone = variant === "phone";
  return (
    <div className="mini-site">
      <div className="mini-nav">
        <span className="flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-md bg-sea" />
          <span className="text-[0.55rem] font-bold tracking-[-0.02em] text-ink">
            Your Business
          </span>
        </span>
        {!isPhone && (
          <span className="flex gap-2 text-[0.5rem] font-medium text-muted">
            <span>About</span>
            <span>Services</span>
            <span>Contact</span>
          </span>
        )}
        <span className="rounded-full bg-coral px-2 py-0.5 text-[0.5rem] font-bold text-deepsea">
          Email
        </span>
      </div>
      <div
        className={`grid gap-3 p-3 ${isPhone ? "" : "grid-cols-[1.2fr_0.8fr] items-center"}`}
      >
        <div>
          <span className="text-[0.48rem] font-bold uppercase tracking-[0.18em] text-sea">
            Welcome
          </span>
          <p
            className={`mt-1 font-semibold leading-[1.1] tracking-[-0.03em] text-ink ${isPhone ? "text-[0.9rem]" : "text-[1.05rem]"}`}
          >
            Trusted expertise, now easier to reach.
          </p>
          <p className="mt-1.5 text-[0.52rem] leading-relaxed text-muted">
            Everything your customers need to know about your services and how
            to connect with you.
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            <PreviewAction dark icon={<Phone size={8} />} label="Call" />
            <PreviewAction icon={<MessageCircle size={8} />} label="WhatsApp" />
            <PreviewAction icon={<Mail size={8} />} label="Email" />
          </div>
        </div>
        <div
          className={`rounded-xl bg-sage ${isPhone ? "h-16" : "h-24"} relative overflow-hidden`}
        >
          <div className="absolute -right-4 -top-4 h-14 w-14 rounded-full bg-coral/50" />
          <div className="absolute bottom-2 left-2 right-2 h-1.5 rounded-full bg-white/70" />
        </div>
      </div>
      <div
        className={`grid gap-2 px-3 pb-3 ${isPhone ? "grid-cols-2" : "grid-cols-3"}`}
      >
        {["Services", "About", "Contact"]
          .slice(0, isPhone ? 2 : 3)
          .map((label, index) => (
            <div
              key={label}
              className="rounded-xl border border-ink/6 bg-cream p-2"
            >
              <span
                className={`block h-3.5 w-3.5 rounded-md ${index === 0 ? "bg-sea/80" : index === 1 ? "bg-gold" : "bg-coral"}`}
              />
              <p className="mt-1.5 text-[0.55rem] font-semibold text-ink">
                {label}
              </p>
              <div className="mt-1 h-1 w-3/4 rounded-full bg-ink/10" />
              <div className="mt-1 h-1 w-1/2 rounded-full bg-ink/10" />
            </div>
          ))}
      </div>
      {!isPhone && (
        <div className="mx-3 mb-3 flex items-center justify-between rounded-xl bg-deepsea px-3 py-2 text-cream">
          <span className="flex items-center gap-1.5 text-[0.52rem]">
            <Mail size={9} className="text-coral" /> Get in touch
          </span>
          <span className="flex items-center gap-1 text-[0.5rem] text-cream/70">
            <Star size={8} className="text-gold" /> Explore services
          </span>
        </div>
      )}
    </div>
  );
}

export function PhoneFrame({ children, className = "" }: FrameProps) {
  return (
    <div className={`phone-frame ${className}`}>
      <div className="phone-notch" />
      <div className="phone-screen">{children}</div>
    </div>
  );
}

function DesktopFrame({ children, className = "" }: FrameProps) {
  return (
    <div className={`desktop-frame ${className}`}>
      <div className="desktop-bar">
        <span />
        <span />
        <span />
        <div className="desktop-address">Your website link</div>
      </div>
      <div className="desktop-screen">{children}</div>
    </div>
  );
}

function TabletFrame({ children, className = "" }: FrameProps) {
  return (
    <div className={`tablet-frame ${className}`}>
      <div className="tablet-screen">{children}</div>
    </div>
  );
}

export function DeviceShowcase() {
  return (
    <div
      className="relative"
      role="img"
      aria-label="An example business website shown on a desktop, tablet and phone"
    >
      <div
        className="blob -top-10 -left-12 h-44 w-44 bg-coral/45 float-slow"
        aria-hidden="true"
      />
      <div
        className="blob -right-10 -bottom-10 h-52 w-52 bg-gold/35 float-slow float-delay"
        aria-hidden="true"
      />
      <div
        className="fluid-stage min-h-[440px] sm:min-h-[560px] lg:min-h-[640px]"
        aria-hidden="true"
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const { currentTarget, clientX, clientY } = event;
          const bounds = currentTarget.getBoundingClientRect();
          currentTarget.style.setProperty(
            "--flow-x",
            `${((clientX - bounds.left) / bounds.width) * 100}%`,
          );
          currentTarget.style.setProperty(
            "--flow-y",
            `${((clientY - bounds.top) / bounds.height) * 100}%`,
          );
        }}
        onPointerLeave={({ currentTarget }) => {
          currentTarget.style.removeProperty("--flow-x");
          currentTarget.style.removeProperty("--flow-y");
        }}
      >
        <div className="fluid-fallback" />
        <div className="blob top-[10%] left-[-15%] h-64 w-64 bg-coral/35 float-slow" />
        <div className="blob right-[-12%] bottom-[5%] h-72 w-72 bg-[#9FC9B9]/60 float-slow float-delay" />
        <div className="fluid-surface" />
        <div className="device-previews pointer-events-none absolute inset-0 z-[3]">
          <DesktopFrame className="absolute top-[9%] right-[14%] left-[6%] sm:right-[18%] sm:left-[8%]">
            <ExampleWebsite variant="desktop" />
          </DesktopFrame>
          <TabletFrame className="absolute bottom-[8%] left-[4%] hidden w-[38%] sm:block">
            <ExampleWebsite variant="tablet" />
          </TabletFrame>
          <PhoneFrame className="absolute right-[5%] bottom-[6%] w-[38%] max-w-[11.5rem] sm:w-[30%]">
            <ExampleWebsite variant="phone" />
          </PhoneFrame>
          <span className="font-hand absolute top-[3%] left-[6%] -rotate-3 text-3xl text-deepsea/70 sm:text-4xl">
            one link, every device
          </span>
        </div>
      </div>
    </div>
  );
}

export function WebsiteQr({ className = "" }: { className?: string }) {
  return (
    <img
      src={qrImage}
      alt="QR code for growwiththeflowmedia.com"
      width="96"
      height="96"
      className={className}
    />
  );
}

export function VisitingCard({ className = "" }: { className?: string }) {
  return (
    <div className={`visiting-card ${className}`}>
      <div className="flex items-start justify-between">
        <span className="h-7 w-7 rounded-lg bg-sea" />
        <WebsiteQr className="h-12 w-12 rounded-md border border-ink/10 p-0.5" />
      </div>
      <div className="mt-5">
        <div className="h-2.5 w-28 rounded-full bg-ink/80" />
        <div className="mt-1.5 h-2 w-20 rounded-full bg-ink/25" />
      </div>
      <div className="mt-5 flex items-end justify-between">
        <div className="space-y-1.5">
          <div className="h-1.5 w-24 rounded-full bg-ink/15" />
          <div className="h-1.5 w-32 rounded-full bg-ink/15" />
        </div>
        <span className="text-[0.6rem] font-semibold text-sea">
          Your website link
        </span>
      </div>
    </div>
  );
}

export function MessageBubble({
  children,
  side = "left",
  tone = "light",
}: {
  children: ReactNode;
  side?: "left" | "right";
  tone?: "light" | "sea";
}) {
  return (
    <div
      className={`flex ${side === "right" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[88%] rounded-[1.25rem] px-4 py-2.5 text-[0.85rem] leading-relaxed shadow-[0_6px_18px_-12px_rgba(0,0,0,0.25)] ${tone === "sea" ? "rounded-br-md bg-sea text-cream" : "rounded-bl-md bg-white text-ink"}`}
      >
        {children}
      </div>
    </div>
  );
}

export function MessagePreview() {
  return (
    <div className="mt-1 overflow-hidden rounded-xl border border-ink/8 bg-cream">
      <div className="h-14 bg-sage relative">
        <div className="absolute -right-3 -top-3 h-10 w-10 rounded-full bg-coral/50" />
        <div className="absolute bottom-2 left-2 h-2 w-16 rounded-full bg-white/80" />
      </div>
      <div className="p-2.5">
        <p className="text-[0.72rem] font-semibold text-ink">
          Your Business: Services &amp; contact
        </p>
        <p className="text-[0.62rem] text-muted">Your website link</p>
      </div>
    </div>
  );
}

export function ReferralDiagram() {
  return (
    <div className="relative mt-6 h-28 overflow-hidden rounded-[1.5rem] bg-sage/70">
      <div className="absolute left-5 top-1/2 flex -translate-y-1/2 items-center gap-2 rounded-full bg-sea px-3 py-1.5 text-[0.65rem] font-semibold text-cream">
        <Share2 size={11} /> Your website link
      </div>
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 300 112"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M128 56 C170 56 170 22 215 22"
          stroke="#2F7565"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M128 56 L215 56"
          stroke="#2F7565"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M128 56 C170 56 170 90 215 90"
          stroke="#2F7565"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      </svg>
      {[22, 56, 90].map((position, index) => (
        <span
          key={position}
          className={`absolute right-[14%] flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-[0.6rem] font-bold ${index === 1 ? "bg-coral text-deepsea" : "bg-white text-sea"}`}
          style={{ top: `${(position / 112) * 100}%` }}
        >
          {index === 0 ? "A" : index === 1 ? "B" : "C"}
        </span>
      ))}
    </div>
  );
}

export function SearchPreview() {
  return (
    <div className="relative mt-6 h-28 overflow-hidden rounded-[1.5rem] bg-lavender">
      <div className="absolute left-5 right-5 top-5 flex items-center gap-2 rounded-full border border-ink/8 bg-white px-3 py-2 text-[0.68rem] text-muted">
        <Search size={12} className="text-sea" /> your business name
      </div>
      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between rounded-xl bg-white/80 px-3 py-2">
        <span className="flex items-center gap-2 text-[0.68rem] font-semibold text-ink">
          <ShieldCheck size={13} className="text-sea" /> Services / Experience /
          Contact
        </span>
        <span className="rounded-full bg-sea px-2 py-0.5 text-[0.58rem] font-bold text-cream">
          Visit
        </span>
      </div>
    </div>
  );
}
