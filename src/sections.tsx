import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  QrCode,
  Share2,
  X,
} from "lucide-react";

import {
  ENQUIRY_URL,
  WHATSAPP_URL,
  newTab,
  benefits,
  withoutWebsite,
  withWebsite,
  features,
  industries,
  printBenefits,
  websiteBenefits,
  services,
  studioValues,
  referralSteps,
  questions,
} from "./content";
import { Reveal, SectionHeading, Handwritten, Squiggle } from "./ui";
import {
  DeviceShowcase,
  ReferralDiagram,
  SearchPreview,
  ExampleWebsite,
  PhoneFrame,
  VisitingCard,
  WebsiteQr,
  MessageBubble,
  MessagePreview,
} from "./illustrations";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-36 lg:pb-32 lg:pt-40"
    >
      <div
        className="blob -left-28 top-28 h-80 w-80 bg-coral/25 float-slow"
        aria-hidden="true"
      />
      <div
        className="blob right-[-8rem] top-10 h-80 w-80 bg-sage float-slow float-delay"
        aria-hidden="true"
      />
      <div className="shell relative grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <Reveal className="relative z-10">
          <span className="eyebrow">
            Your reputation deserves a digital home
          </span>
          <h1 className="display mt-7 max-w-3xl text-ink">
            Your Reputation Is Already Growing. Is Your Online Presence{" "}
            <span className="relative inline-block">
              <Handwritten>Keeping Up?</Handwritten>
              <Squiggle className="absolute -bottom-2 left-1 w-32" />
            </span>
          </h1>
          <p className="soft-copy mt-9 max-w-xl">
            You've invested time, expertise and effort into building your
            business. Now make it easier for people to discover what you do,
            understand your services and connect with you through one
            professional website.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={ENQUIRY_URL} {...newTab} className="btn btn-primary">
              Build My Website <ArrowUpRight size={18} strokeWidth={2} />
            </a>
            <a href="#why-it-matters" className="btn btn-secondary">
              See Why It Matters <ArrowDown size={17} strokeWidth={1.9} />
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink/8 pt-6 text-sm font-medium text-deepsea">
            <span className="inline-flex items-center gap-2">
              <Check size={16} className="text-sea" /> One shareable link
            </span>
            <span className="inline-flex items-center gap-2">
              <Check size={16} className="text-sea" /> One-tap contact
            </span>
            <span className="inline-flex items-center gap-2">
              <Check size={16} className="text-sea" /> Any industry
            </span>
          </div>
        </Reveal>
        <Reveal delay={160} className="relative z-10">
          <DeviceShowcase />
        </Reveal>
      </div>
    </section>
  );
}

export function Introduction() {
  return (
    <section className="relative pb-6 sm:pb-10">
      <div className="shell">
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-[1.5rem] font-medium leading-[1.35] tracking-[-0.03em] text-ink sm:text-[2rem] lg:text-[2.4rem]">
              You already have WhatsApp, a visiting card, and customers who
              recommend you.{" "}
              <span className="text-muted">
                A website doesn't replace any of that. It gives all of it{" "}
                <Handwritten sea>one place to live.</Handwritten>
              </span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function WhyItMatters() {
  return (
    <section
      id="why-it-matters"
      className="section-round relative bg-sage-soft py-24 sm:py-28"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="Why does your business need a website?"
          title={
            <>
              You've Built the Reputation. Let's Build the{" "}
              <Handwritten sea>Digital Presence.</Handwritten>
            </>
          }
          copy="Not a complicated platform. A professional place where the trust you've already earned can be discovered, understood and shared."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-6">
          {benefits.map((benefit, index) => {
            const BenefitIcon = benefit.icon,
              featured = index < 2,
              columns =
                featured || index >= 8 ? "lg:col-span-3" : "lg:col-span-2";
            return (
              <Reveal
                key={benefit.title}
                delay={(index % 3) * 80}
                className={`h-full ${columns}`}
              >
                <article
                  className={`soft-card card-hover flex h-full flex-col bg-white/80 ${featured ? "p-7 sm:p-9" : "p-6 sm:p-7"}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`icon-tile ${featured ? "h-12 w-12" : ""}`}
                    >
                      <BenefitIcon size={21} strokeWidth={1.8} />
                    </span>
                    <span className="text-xs font-semibold tracking-[0.16em] text-sea/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3
                    className={`mt-6 font-semibold tracking-[-0.03em] text-ink ${featured ? "text-[1.6rem] leading-tight" : "card-title text-[1.15rem]"}`}
                  >
                    {benefit.title}
                  </h3>
                  <p
                    className={`mt-3 font-medium leading-relaxed text-deepsea ${featured ? "text-[1rem]" : "text-[0.92rem]"}`}
                  >
                    {benefit.lead}
                  </p>
                  <p
                    className={`mt-2 leading-relaxed text-muted ${featured ? "text-[0.97rem]" : "text-[0.9rem]"}`}
                  >
                    {benefit.body}
                  </p>
                  {index === 0 && <ReferralDiagram />}
                  {index === 1 && <SearchPreview />}
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[1.05rem] font-medium text-deepsea">
            Don't just get recommended. Give people somewhere to discover you.
          </p>
          <a href={ENQUIRY_URL} {...newTab} className="btn btn-primary">
            Give My Business an Online Presence <ArrowUpRight size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function WebsiteComparison() {
  return (
    <section id="comparison" className="relative py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Before and after"
          align="center"
          title={
            <>
              The Difference Is More Than Just{" "}
              <Handwritten>Having a Website.</Handwritten>
            </>
          }
          copy="Same business. Same reputation. A very different experience for the people trying to reach you."
        />
        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-[1fr_auto_1fr]">
          <Reveal className="h-full">
            <div className="compare-col compare-without h-full">
              <span className="eyebrow eyebrow-muted">Without a website</span>
              <h3 className="mt-5 text-[1.5rem] font-semibold tracking-[-0.03em] text-ink">
                Information lives in scattered places.
              </h3>
              <ul className="mt-7 space-y-4">
                {withoutWebsite.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[0.97rem] leading-relaxed text-muted"
                  >
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink/6 text-ink/45">
                      <X size={13} strokeWidth={2.2} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-2 opacity-70">
                {[
                  "Card photo",
                  "Address text",
                  "Old chat",
                  "Phone no.",
                  "Insta link",
                ].map((point) => (
                  <span
                    key={point}
                    className="rounded-full border border-dashed border-ink/25 px-3 py-1 text-[0.7rem] font-medium text-ink/55"
                  >
                    {point}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} className="flex items-center justify-center">
            <div className="compare-pivot" aria-hidden="true">
              <ArrowRight
                size={24}
                strokeWidth={2.2}
                className="hidden lg:block"
              />
              <ArrowDown size={24} strokeWidth={2.2} className="lg:hidden" />
            </div>
          </Reveal>
          <Reveal delay={200} className="h-full">
            <div className="dark-panel compare-col h-full">
              <span className="eyebrow eyebrow-light">With a website</span>
              <h3 className="mt-5 text-[1.5rem] font-semibold tracking-[-0.03em] text-cream">
                Everything meets under one link.
              </h3>
              <ul className="mt-7 space-y-4">
                {withWebsite.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[0.97rem] leading-relaxed text-cream/80"
                  >
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-coral text-deepsea">
                      <Check size={13} strokeWidth={2.6} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-[0.8rem] font-semibold text-deepsea">
                <Share2 size={14} className="text-sea" /> Your website link
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-8 text-center">
          <p className="text-sm text-muted">
            A website makes your business easier to understand and reach. It
            isn't a guarantee of customers, and we won't pretend otherwise.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function WhatsIncluded() {
  return (
    <section
      id="whats-included"
      className="section-round relative bg-sage py-24 sm:py-28"
    >
      <div className="shell grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="relative order-2 lg:order-1">
          <div
            className="blob -left-10 top-10 h-48 w-48 bg-coral/35 float-slow"
            aria-hidden="true"
          />
          <div
            className="relative mx-auto w-[16rem] sm:w-[17.5rem]"
            aria-hidden="true"
          >
            <PhoneFrame>
              <ExampleWebsite variant="phone" />
              <div className="space-y-2 px-3 pb-3">
                <div className="flex items-center justify-between rounded-xl bg-sage px-3 py-2 text-[0.55rem] font-semibold text-deepsea">
                  <span>Talk to our team</span>
                  <span className="text-sea">Get in touch</span>
                </div>
                <div className="flex gap-1.5">
                  <span className="grid h-7 flex-1 place-items-center rounded-lg bg-sea text-cream">
                    <Phone size={11} />
                  </span>
                  <span className="grid h-7 flex-1 place-items-center rounded-lg bg-[#DFF3E8] text-sea">
                    <MessageCircle size={11} />
                  </span>
                  <span className="grid h-7 flex-1 place-items-center rounded-lg bg-lavender text-sea">
                    <Mail size={11} />
                  </span>
                </div>
              </div>
            </PhoneFrame>
            <div className="floating-note -left-8 top-[22%] hidden sm:flex">
              <Phone size={15} /> Tap to call
            </div>
            <div className="floating-note -right-10 top-[48%] hidden sm:flex">
              <MessageCircle size={15} /> Opens WhatsApp
            </div>
            <div className="floating-note -left-6 bottom-[12%] hidden sm:flex">
              <Mail size={15} /> Send an email
            </div>
          </div>
        </Reveal>
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="What does your website actually include?"
            title={
              <>
                Everything Your Customers Need.{" "}
                <Handwritten sea>All in One Place.</Handwritten>
              </>
            }
            copy="From the first impression to the first enquiry, every part of the page gives customers a clearer reason to stay, share or get in touch."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {features.map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <Reveal
                  key={feature.title}
                  delay={(index % 2) * 60}
                  className={
                    index === features.length - 1 ? "sm:col-span-2" : undefined
                  }
                >
                  <div className="flex h-full items-center gap-3 rounded-[1.25rem] border border-ink/6 bg-white/80 px-4 py-3.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sage text-sea">
                      <FeatureIcon size={17} strokeWidth={1.9} />
                    </span>
                    <span className="text-[0.92rem] font-medium text-ink">
                      {feature.title}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-8">
            <a href={ENQUIRY_URL} {...newTab} className="btn btn-primary">
              Create My Business Website <ArrowUpRight size={18} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function WhoBenefits() {
  return (
    <section id="who-benefits" className="relative py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Who benefits from a professional website?"
          title={
            <>
              Whether You're Building a Practice or Growing a Business, Your
              Online Presence <Handwritten>Matters.</Handwritten>
            </>
          }
          copy="A few examples of how a website helps different kinds of businesses. These are illustrations, not boundaries. If your business has customers, it can benefit from a place online."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => {
            const IndustryIcon = industry.icon;
            return (
              <Reveal
                key={industry.title}
                delay={(index % 3) * 80}
                className="h-full"
              >
                <article
                  className={`soft-card card-hover flex h-full flex-col p-6 sm:p-7 ${industry.tone}`}
                >
                  <span className="icon-tile">
                    <IndustryIcon size={21} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-6 text-[1.12rem] font-semibold tracking-[-0.025em] text-ink">
                    {industry.title}
                  </h3>
                  <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted">
                    {industry.example}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-10">
          <p className="max-w-2xl text-[1rem] font-medium text-deepsea">
            Your industry doesn't define your digital potential. We create
            digital experiences around your business, your audience and your
            vision.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function PrintVsWeb() {
  return (
    <section
      id="print-vs-web"
      className="section-round relative bg-lavender py-24 sm:py-28"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="A smarter alternative to repeated print marketing"
          title={
            <>
              Stop Reprinting Your Introduction.{" "}
              <Handwritten sea>Start Sharing It.</Handwritten>
            </>
          }
          copy="Visiting cards and brochures still have their place. A website simply gives them somewhere to point, and keeps working long after the card is gone."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="soft-card flex h-full flex-col bg-white/75 p-7 sm:p-9">
              <span className="eyebrow eyebrow-muted">
                Physical visiting cards
              </span>
              <div className="relative mt-8 flex justify-center py-4">
                <VisitingCard className="rotate-[-4deg]" />
                <VisitingCard className="absolute translate-x-10 translate-y-6 rotate-[5deg] opacity-60" />
              </div>
              <ul className="mt-8 space-y-3.5">
                {printBenefits.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[0.95rem] text-muted"
                  >
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink/6 text-ink/45">
                      <Minus size={13} strokeWidth={2.2} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={140} className="h-full">
            <div className="dark-panel flex h-full flex-col p-7 sm:p-9">
              <span className="eyebrow eyebrow-light">
                A professional website
              </span>
              <div className="relative mt-8 flex items-center justify-center gap-6 py-4">
                <div className="w-[9.5rem]">
                  <PhoneFrame>
                    <ExampleWebsite variant="phone" />
                  </PhoneFrame>
                </div>
                <div className="rounded-[1.25rem] bg-cream p-3 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)]">
                  <WebsiteQr className="h-24 w-24" />
                  <p className="mt-2 text-center text-[0.6rem] font-semibold text-deepsea">
                    Scan to visit
                  </p>
                </div>
              </div>
              <ul className="mt-8 space-y-3.5">
                {websiteBenefits.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[0.95rem] text-cream/85"
                  >
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-coral text-deepsea">
                      <Check size={13} strokeWidth={2.6} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-6">
          <div className="soft-card flex flex-col gap-5 bg-white/80 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-start gap-4">
              <span className="icon-tile shrink-0">
                <QrCode size={21} strokeWidth={1.8} />
              </span>
              <div>
                <h3 className="text-[1.1rem] font-semibold tracking-[-0.025em] text-ink">
                  Your website becomes your digital visiting card.
                </h3>
                <p className="mt-1.5 max-w-2xl text-[0.93rem] leading-relaxed text-muted">
                  Add your website's QR code to the cards, reception desk,
                  brochures or stationery you already use. One scan opens your
                  entire business. Keep your print materials; just give them
                  somewhere to lead.
                </p>
              </div>
            </div>
            <a
              href={ENQUIRY_URL}
              {...newTab}
              className="btn btn-outline shrink-0"
            >
              Get Started <ArrowUpRight size={17} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Thoughtfully Designed Around{" "}
              <Handwritten>Your Business.</Handwritten>
            </>
          }
          copy="Each service is described by what it does for your business, not by the technology behind it."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {services.map((service, index) => {
            const ServiceIcon = service.icon;
            return (
              <Reveal
                key={service.title}
                delay={(index % 2) * 80}
                className="h-full"
              >
                <article
                  className={`soft-card card-hover flex h-full min-h-[15rem] flex-col justify-between p-7 sm:p-8 ${service.tone}`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <span className="icon-tile h-12 w-12">
                      <ServiceIcon size={21} strokeWidth={1.8} />
                    </span>
                    <span className="text-sm font-semibold tracking-[0.16em] text-sea/55">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-8">
                    <h3 className="card-title text-ink">{service.title}</h3>
                    <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-muted">
                      {service.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section
      id="why-us"
      className="section-round relative bg-sage-soft py-24 sm:py-28"
    >
      <div className="shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Why Grow with the Flow Media?"
            title={
              <>
                A Professional Digital Presence, Without{" "}
                <Handwritten sea>Unnecessary Complexity.</Handwritten>
              </>
            }
            copy="We turn the reputation you have built in person into a website people can understand, remember and pass on."
          />
          <Reveal className="mt-10">
            <div className="rounded-[1.75rem] border border-gold/50 bg-[#FBF3DD]/70 p-6">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-deepsea">
                A note on transparency
              </p>
              <p className="mt-2 text-[0.93rem] leading-relaxed text-ink/80">
                Website design and development is a one-time investment. Domain
                registration and hosting are typically third-party services with
                their own separate renewal costs. We'll explain these clearly
                rather than promising free lifetime domains or hosting.
              </p>
            </div>
          </Reveal>
          <Reveal className="mt-8">
            <a href={ENQUIRY_URL} {...newTab} className="btn btn-primary">
              Let's Build My Digital Presence <ArrowUpRight size={18} />
            </a>
          </Reveal>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {studioValues.map((value, index) => (
            <Reveal
              key={value.title}
              delay={(index % 2) * 70}
              className="h-full"
            >
              <div className="flex h-full gap-4 rounded-[1.5rem] border border-ink/6 bg-white/80 p-5">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sea text-cream">
                  <Check size={14} strokeWidth={2.6} />
                </span>
                <div>
                  <h3 className="text-[1rem] font-semibold tracking-[-0.02em] text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-[0.88rem] leading-relaxed text-muted">
                    {value.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReferralScenario() {
  return (
    <section id="scenario" className="relative py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="A real-life scenario"
          align="center"
          title={
            <>
              Imagine Someone Just <Handwritten>Recommended</Handwritten> Your
              Business.
            </>
          }
          copy="This happens every day, to businesses just like yours. Here's how it looks when there's somewhere for that recommendation to land."
        />
        <div className="relative mt-16 grid gap-6 lg:grid-cols-3">
          <div className="step-line" aria-hidden="true" />
          {referralSteps.map((step, index) => (
            <Reveal key={step.step} delay={index * 120} className="h-full">
              <article className="soft-card flex h-full flex-col p-6 sm:p-7">
                <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full bg-sea text-[0.85rem] font-bold text-cream shadow-[0_14px_30px_-18px_rgba(23,72,61,0.9)]">
                  {step.step}
                </span>
                <h3 className="mt-5 text-[1.25rem] font-semibold tracking-[-0.03em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">
                  {step.body}
                </p>
                <div className="mt-6 flex-1 rounded-[1.5rem] bg-sage-soft p-4">
                  {index === 0 && (
                    <div className="space-y-2.5">
                      <MessageBubble>
                        You should go to the place I visit, they're really good.
                      </MessageBubble>
                      <MessageBubble side="right" tone="sea">
                        Oh nice! Do you have their details?
                      </MessageBubble>
                      <MessageBubble>
                        Hang on, let me find their number... I think I have a
                        photo of the card somewhere.
                      </MessageBubble>
                    </div>
                  )}
                  {index === 1 && (
                    <div className="space-y-2.5">
                      <MessageBubble side="right" tone="sea">
                        Do you have their details?
                      </MessageBubble>
                      <MessageBubble>
                        Here, everything's on their website:
                        <MessagePreview />
                      </MessageBubble>
                      <MessageBubble side="right" tone="sea">
                        Perfect, thanks!
                      </MessageBubble>
                    </div>
                  )}
                  {index === 2 && (
                    <div className="mx-auto w-[10.5rem]">
                      <PhoneFrame>
                        <ExampleWebsite variant="phone" />
                      </PhoneFrame>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14">
          <div className="dark-panel flex flex-col items-start justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center lg:p-14">
            <div className="max-w-2xl">
              <h3 className="text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.04em] text-cream sm:text-[2.6rem]">
                Your next customer might already be hearing about you. Make sure
                they have{" "}
                <span className="font-hand text-[1.3em] text-coral">
                  somewhere to find you.
                </span>
              </h3>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href={ENQUIRY_URL} {...newTab} className="btn btn-cream">
                Build My Website <ArrowUpRight size={18} />
              </a>
              <a
                href={WHATSAPP_URL}
                {...newTab}
                className="btn border border-cream/25 bg-transparent text-cream hover:bg-cream/10"
              >
                <MessageCircle size={17} /> Let's Talk About My Business
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faq" className="section-round relative bg-sage py-24 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Honest questions"
            title={
              <>
                "But I Already Have..."{" "}
                <Handwritten sea>We Hear You.</Handwritten>
              </>
            }
            copy="These are the real questions business owners ask us. The honest answers matter more than a sales pitch."
          />
          <Reveal className="mt-8">
            <a href={WHATSAPP_URL} {...newTab} className="btn btn-secondary">
              <MessageCircle size={17} /> Ask Us Anything on WhatsApp
            </a>
          </Reveal>
        </div>
        <div className="space-y-3">
          {questions.map((question, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={question.q} delay={index * 50}>
                <div className={`faq-item ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-trigger-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{question.q}</span>
                    <span className="faq-icon">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${index}`}
                    className="faq-panel"
                    hidden={!isOpen}
                  >
                    <p>{question.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
