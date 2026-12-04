import {
  Bookmark,
  Briefcase,
  Clock,
  Dumbbell,
  FileText,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Layers,
  LayoutTemplate,
  Link2,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  PenTool,
  Phone,
  Repeat,
  Rocket,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  Store,
  UserRound,
  Users,
  Wrench,
} from "lucide-react";

export const ENQUIRY_URL = "https://tally.so/r/ja0lxJ";
export const PHONE_NUMBER = "+91 7470676934";
const phoneDigits = PHONE_NUMBER.replace(/\D/g, "");
export const PHONE_URL = `tel:+${phoneDigits}`;
export const WHATSAPP_URL = `https://wa.me/${phoneDigits}`;
export const EMAIL_ADDRESS = "hello@growwiththeflowmedia.com";
export const EMAIL_URL = `mailto:${EMAIL_ADDRESS}`;
export const newTab = { target: "_blank", rel: "noopener noreferrer" };

export const navigation = [
  { label: "Home", id: "home" },
  { label: "Why It Matters", id: "why-it-matters" },
  { label: "What's Included", id: "whats-included" },
  { label: "Services", id: "services" },
  { label: "FAQ", id: "faq" },
  { label: "Contact", id: "contact" },
] as const;

export const benefits = [
  {
    title: "Turn Word-of-Mouth Into Something Shareable",
    lead: "People recommend businesses every day. But what happens when someone asks for your contact details?",
    body: "Instead of forwarding visiting card photographs, typing out addresses or explaining your services repeatedly, your existing customers can simply share one website link. One recommendation can introduce your business to multiple new people.",
    icon: Share2,
  },
  {
    title: "Build Trust Before the First Conversation",
    lead: "When someone hears about your business, they may search for you before contacting you.",
    body: "A professionally designed website gives them somewhere to explore your business, understand your experience, discover your services and find your contact information. Give potential customers more reasons to feel confident about approaching you.",
    icon: ShieldCheck,
  },
  {
    title: "Your Digital Visiting Card Never Needs to Be Reprinted",
    lead: "Physical visiting cards can get misplaced, damaged or discarded.",
    body: "A website gives you a digital destination that people can save, bookmark and share whenever they need your services. Instead of distributing another card, simply share your link.",
    icon: Bookmark,
  },
  {
    title: "Make Your Business Accessible Beyond Business Hours",
    lead: "Your website can introduce your business even when you're unavailable to answer calls or messages.",
    body: "Potential customers can explore your services, view important information and find the appropriate way to contact you whenever they need. Your website works as your digital introduction around the clock.",
    icon: Clock,
  },
  {
    title: "Make Existing Customers Return More Easily",
    lead: "A website isn't only for acquiring new customers.",
    body: "Your existing customers can revisit your website whenever they need your contact number, your business details or a reminder of your services. Make it easier for people who already trust you to reach you again.",
    icon: Repeat,
  },
  {
    title: "Turn One Recommendation Into Multiple Opportunities",
    lead: "Imagine someone recommending your clinic, consultancy, fitness studio or professional service to three other people.",
    body: "Each person can open the same website, understand your offering and independently decide whether to approach you. Your existing reputation can become easier to share and discover.",
    icon: Users,
  },
  {
    title: "Give Your Business a Professional Identity",
    lead: "Your business deserves an online presence that reflects the quality of your work.",
    body: "A professionally designed website creates a central place for your business identity, services, contact information and important links.",
    icon: Sparkles,
  },
  {
    title: "Be Easier to Find and Remember",
    lead: "People forget phone numbers, misplace visiting cards and lose old conversations.",
    body: "A memorable website link is easier to save and share. Help customers keep your business within reach.",
    icon: MapPin,
  },
  {
    title: "One Link. Everything in One Place.",
    lead: "Bring together your introduction, services and the ways customers can reach you by phone, WhatsApp or email.",
    body: "No more sending customers multiple links and photographs.",
    icon: Link2,
  },
  {
    title: "A Long-Term Digital Asset",
    lead: "Unlike repeatedly printing and distributing physical marketing materials, a website gives your business a reusable online destination.",
    body: "It can continue representing your business as your services, contact details and professional identity evolve.",
    icon: Landmark,
  },
];

export const withoutWebsite = [
  "Customers repeatedly ask for basic information.",
  "Visiting cards can get misplaced.",
  "Referrals require manually sharing contact details.",
  "Your services may not be clearly presented in one place.",
  "Potential customers have fewer opportunities to explore your business independently.",
  "Customers may need to contact you just to find basic information.",
];

export const withWebsite = [
  "One link introduces your entire business.",
  "Customers can explore services whenever convenient.",
  "Your website can be shared with every referral.",
  "Contact details and important links stay together.",
  "Existing customers can return whenever they need information.",
  "New prospects get a professional introduction before contacting you.",
];

export const industries = [
  {
    title: "Doctors & Independent Medical Professionals",
    example:
      "Help patients explore your specialisation, services, clinic details and how to get in touch.",
    icon: Stethoscope,
    tone: "bg-sage",
  },
  {
    title: "Clinics & Healthcare Providers",
    example:
      "Present your departments, practitioners, timings and location in one trusted place.",
    icon: HeartPulse,
    tone: "bg-white/80",
  },
  {
    title: "Physiotherapists & Wellness Professionals",
    example:
      "Explain your approach, treatments and how new clients can get in touch.",
    icon: HeartHandshake,
    tone: "bg-[#FFF1EE]",
  },
  {
    title: "Consultants & Independent Experts",
    example:
      "Present your expertise, services and professional background in one place.",
    icon: Briefcase,
    tone: "bg-lavender",
  },
  {
    title: "Fitness Studios & Gyms",
    example:
      "Showcase your programmes, facilities, schedules and enquiry options.",
    icon: Dumbbell,
    tone: "bg-[#FBF3DD]",
  },
  {
    title: "Coaches & Educators",
    example:
      "Introduce what you teach, who it's for and how people can enrol or enquire.",
    icon: GraduationCap,
    tone: "bg-white/80",
  },
  {
    title: "Local Businesses",
    example:
      "Make your services, location and contact details easier to discover and share.",
    icon: Store,
    tone: "bg-sage",
  },
  {
    title: "Entrepreneurs & Startups",
    example: "Give your new venture a credible first impression from day one.",
    icon: Rocket,
    tone: "bg-lavender",
  },
  {
    title: "Personal Brands & Service Providers",
    example:
      "Bring your work, offerings and every way to reach you under one memorable link.",
    icon: Wrench,
    tone: "bg-[#FFF1EE]",
  },
];

export const printBenefits = [
  "Can be lost or discarded.",
  "Have limited information.",
  "Need to be physically distributed.",
  "Need reprinting when details change.",
];

export const websiteBenefits = [
  "Can be shared instantly.",
  "Can contain much more information.",
  "Can be saved on a phone.",
  "Can be revisited whenever required.",
  "Can connect customers directly to your business.",
  "Can be updated as your business evolves.",
];

export const services = [
  {
    title: "Professional Business Webpages",
    description:
      "A polished introduction to your business that helps people understand what you do and feel confident approaching you.",
    icon: LayoutTemplate,
    tone: "bg-sage",
  },
  {
    title: "Custom Landing Pages",
    description:
      "Focused pages built around one goal, one audience and one clear next step, whether that's an enquiry, a call or a message.",
    icon: PenTool,
    tone: "bg-lavender",
  },
  {
    title: "Digital Brand Presence",
    description:
      "A cohesive look and voice across your website, so your online identity reflects the quality of your work.",
    icon: Palette,
    tone: "bg-[#FFF1EE]",
  },
  {
    title: "Smart Contact Integration",
    description:
      "WhatsApp, call and email links placed where people expect them, so reaching you takes one tap.",
    icon: Link2,
    tone: "bg-[#FBF3DD]",
  },
];

export const referralSteps = [
  {
    step: "01",
    title: "The Recommendation",
    body: "A customer tells a friend about a doctor, consultant or business they trust.",
  },
  {
    step: "02",
    title: "The Discovery",
    body: "Instead of searching through old messages or asking for multiple details, the friend receives one website link.",
  },
  {
    step: "03",
    title: "The Connection",
    body: "They explore the business, understand the services and reach out in the way that works best for them.",
  },
];

export const questions = [
  {
    q: "I already get customers through references. Why would I need a website?",
    a: "That's exactly why a website helps. It makes those references easier to share and gives new prospects somewhere to explore your business before they contact you. One link can travel further than a forwarded phone number.",
  },
  {
    q: "What do I need to have ready to get started?",
    a: "Start with the enquiry form. Tell us what you do, who you serve and what you want your website to help with. You can share ideas in your own words.",
  },
  {
    q: "I already have visiting cards.",
    a: "Keep using them. A website gives people a digital destination they can save, revisit and share without carrying a physical card. You can even print your website's QR code on the cards you already use.",
  },
  {
    q: "I don't think I need a website.",
    a: "You may not need a complicated website. But a professional digital presence can make your business easier to understand, discover and contact, for new enquiries and for customers who already trust you.",
  },
  {
    q: "I don't have time to manage a website.",
    a: "Our objective is to create a straightforward digital presence that doesn't require you to constantly publish content or manage a complicated platform. It's designed to represent you quietly in the background.",
  },
  {
    q: "Is the website a one-time cost?",
    a: "The design and development of your website is a one-time investment. Domain registration and hosting are typically third-party services with their own separate renewal costs, and we're transparent about that from the start.",
  },
];

export const features = [
  { title: "A first impression worth passing on", icon: Sparkles },
  { title: "Services people can size up at a glance", icon: Layers },
  { title: "An About section that sounds like you", icon: UserRound },
  { title: "One tap from interest to a phone call", icon: Phone },
  { title: "Open a WhatsApp chat right from the page", icon: MessageCircle },
  { title: "Email without copying an address", icon: Mail },
  { title: "A layout built for the phone in their hand", icon: Smartphone },
  { title: "Key details people can find without asking", icon: FileText },
  { title: "One link to send with every recommendation", icon: Share2 },
];

export const studioValues = [
  {
    title: "A site that sounds like you",
    body: "We lead with what makes your work worth choosing, using a layout and voice that feel like your business.",
  },
  {
    title: "Your customers set the brief",
    body: "A clinic, a studio and a shop need different things. We start with what your customers need to know before they reach out.",
  },
  {
    title: "Made for the moment they tap",
    body: "We design for the phone first, with text people can read and buttons they can use without zooming in.",
  },
  {
    title: "Give people a reason to trust you",
    body: "Show what you do and how you work so visitors can feel confident taking the next step.",
  },
  {
    title: "Less searching, more talking",
    body: "When someone is ready to reach out, they can call, open WhatsApp or email without looking up your details.",
  },
  {
    title: "Send one link, not five messages",
    body: "Your story, services and contact details travel together each time someone recommends you.",
  },
  {
    title: "Start with what you already know",
    body: "Tell us what you offer and who you serve. We'll shape that into a site you can share.",
  },
  {
    title: "Pay for the design once",
    body: "Design and development are a one-time investment, not a monthly design fee. Domain and hosting renewals are separate.",
  },
];
