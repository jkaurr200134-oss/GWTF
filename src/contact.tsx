import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageCircle,
  MousePointerClick,
  Phone,
} from "lucide-react";
import {
  EMAIL_ADDRESS,
  EMAIL_URL,
  ENQUIRY_URL,
  PHONE_NUMBER,
  PHONE_URL,
  WHATSAPP_URL,
  navigation,
  newTab,
  services,
} from "./content";
import { BrandLink, Handwritten, Reveal, SectionHeading, Squiggle } from "./ui";

const contactOptions = [
  {
    label: "WhatsApp",
    detail: PHONE_NUMBER,
    action: "Chat With Us",
    icon: MessageCircle,
    href: WHATSAPP_URL,
    external: true,
  },
  {
    label: "Phone",
    detail: PHONE_NUMBER,
    action: "Call Us",
    icon: Phone,
    href: PHONE_URL,
  },
  {
    label: "Email",
    detail: EMAIL_ADDRESS,
    action: "Email Us",
    icon: Mail,
    href: EMAIL_URL,
    wide: true,
  },
];

function ContactCard({ option }: { option: (typeof contactOptions)[number] }) {
  const { label, detail, action, icon: Icon, href, external } = option;
  return (
    <a
      href={href}
      {...(external ? newTab : {})}
      className="soft-card card-hover group flex h-full flex-col justify-between gap-5 p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="icon-tile h-11 w-11 rounded-[1rem]">
          <Icon size={20} strokeWidth={1.8} />
        </span>
        <ArrowUpRight
          size={19}
          className="text-sea transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>
      <div>
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-sea">
          {label}
        </p>
        <p className="mt-1.5 text-[1.05rem] font-semibold break-words tracking-[-0.02em] text-ink">
          {detail}
        </p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-deepsea">
          {action} <ArrowRight size={15} />
        </p>
      </div>
    </a>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="section-round relative bg-cream py-24 sm:py-28"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="Contact and connect"
          title={
            <>
              Let's Bring Your Vision <Handwritten>Online.</Handwritten>
            </>
          }
          copy="Have a business idea, an established practice, or a brand ready for its next step? Tell us what you're looking for. We'd love to explore how we can help."
        />
        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal className="h-full">
            <div className="dark-panel flex h-full min-h-[27rem] flex-col justify-between p-8 sm:p-10">
              <div>
                <span className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-coral">
                  Primary enquiry
                </span>
                <h3 className="mt-6 max-w-md text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.045em] text-cream sm:text-[3rem]">
                  Tell us about your{" "}
                  <span className="font-hand text-[1.3em] text-coral">
                    business.
                  </span>
                </h3>
                <p className="mt-6 max-w-md text-[1rem] leading-relaxed text-cream/70">
                  Our short external enquiry form is the easiest way to begin.
                  Share your business details, requirements and ideas in your
                  own words. No account, no commitment.
                </p>
              </div>
              <div className="mt-10">
                <a href={ENQUIRY_URL} {...newTab} className="btn btn-cream">
                  Start Your Project <ArrowUpRight size={18} />
                </a>
                <p className="mt-4 text-xs leading-relaxed text-cream/55">
                  Opens the Grow with the Flow Media enquiry form in a new tab.
                </p>
              </div>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:auto-rows-fr">
            {contactOptions.map((option, index) => (
              <Reveal
                key={option.label}
                className={`h-full ${option.wide ? "sm:col-span-2" : ""}`}
                delay={(index + 1) * 60}
              >
                <ContactCard option={option} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-deepsea pb-8 pt-20 text-cream sm:pt-24">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_0.7fr_1fr_1fr] lg:gap-10">
          <div>
            <BrandLink light />
            <p className="mt-6 text-[1.35rem] leading-tight font-semibold tracking-[-0.03em] text-cream">
              Your Reputation Deserves a{" "}
              <span className="font-hand text-[1.3em] text-coral">
                Digital Home.
              </span>
            </p>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-cream/65">
              Thoughtfully designed digital experiences for businesses ready to
              grow.
            </p>
            <Squiggle className="mt-5 w-28 text-coral" />
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-sm text-cream/70 transition hover:text-cream"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.map(({ title }) => (
                <li key={title}>
                  <a
                    href="#services"
                    className="text-sm text-cream/70 transition hover:text-cream"
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">
              Connect
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={WHATSAPP_URL}
                  {...newTab}
                  className="inline-flex items-center gap-2 text-sm text-cream/70 transition hover:text-cream"
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={EMAIL_URL}
                  className="inline-flex items-center gap-2 text-sm text-cream/70 transition hover:text-cream"
                >
                  <Mail size={15} /> Email
                </a>
              </li>
            </ul>
            <a
              href={ENQUIRY_URL}
              {...newTab}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2.5 text-sm font-semibold text-cream transition hover:bg-cream/20"
            >
              <MousePointerClick size={16} /> Build My Website
            </a>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-cream/12 pt-7 text-sm text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Grow with the Flow Media. All
            rights reserved.
          </p>
          <p>Design, simplicity, and meaningful connections.</p>
        </div>
      </div>
    </footer>
  );
}
