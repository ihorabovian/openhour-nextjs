import type { StaticImageData } from "next/image";

import siteGym from "@/assets/images/sites/gym.jpg";
import siteSalon from "@/assets/images/sites/salon.jpg";
import siteClinic from "@/assets/images/sites/clinic.jpg";
import siteTutor from "@/assets/images/sites/tutor.jpg";
import siteCafe from "@/assets/images/sites/cafe.jpg";
import platformAiReceptionist from "@/assets/images/platform/ai-receptionist.jpg";
import platformClientProfiles from "@/assets/images/platform/client-profiles.jpg";
import platformTeamCalendar from "@/assets/images/platform/team-calendar.jpg";
import platformAnalytics from "@/assets/images/platform/analytics.jpg";
import platformReviews from "@/assets/images/platform/reviews.jpg";
import platformCustomDomain from "@/assets/images/platform/custom-domain.jpg";
import platformBusinessEmail from "@/assets/images/platform/business-email.jpg";
import platformMobileApp from "@/assets/images/platform/mobile-app.jpg";
import avatarMaya from "@/assets/images/avatars/maya.jpg";
import avatarDev from "@/assets/images/avatars/dev.jpg";
import avatarJordan from "@/assets/images/avatars/jordan.jpg";
import avatarBarista from "@/assets/images/avatars/barista.jpg";
import avatarFlorist from "@/assets/images/avatars/florist.jpg";
import featureBooking from "@/assets/images/features/booking.jpg";
import featurePayments from "@/assets/images/features/payments.jpg";
import featureInvoices from "@/assets/images/features/invoices.jpg";
import featureReminders from "@/assets/images/features/reminders.jpg";
import featureMemberships from "@/assets/images/features/memberships.jpg";
import featureWebsite from "@/assets/images/features/website.jpg";
import heroStudio from "@/assets/images/hero/studio.jpg";

export type NavLink = {
  label: string;
  href: string;
  description: string;
};

export type NavColumn = {
  title: string;
  links: NavLink[];
};

export type NavMenu = {
  label: string;
  columns: NavColumn[];
  feature: {
    title: string;
    description: string;
    href: string;
    cta: string;
  };
};

export const NAV_MENUS: NavMenu[] = [
  {
    label: "Product",
    columns: [
      {
        title: "Run your day",
        links: [
          { label: "Online booking", href: "#features", description: "Let clients book 24/7 from any device" },
          { label: "Payments", href: "#features", description: "Cards, Apple Pay and deposits" },
          { label: "Invoices", href: "#features", description: "Send, track and get paid faster" },
          { label: "Reminders", href: "#features", description: "Texts and emails that cut no-shows" },
        ],
      },
      {
        title: "Grow",
        links: [
          { label: "AI website", href: "#ai-builder", description: "A site that takes bookings, built in minutes" },
          { label: "Memberships", href: "#features", description: "Packages, passes and subscriptions" },
          { label: "Reviews", href: "#platform", description: "Collect five-star reviews on autopilot" },
          { label: "Analytics", href: "#platform", description: "Know your busiest hours and best clients" },
        ],
      },
    ],
    feature: {
      title: "Meet your AI receptionist",
      description: "Answers questions, fills cancellations and books clients while you work.",
      href: "#ai-builder",
      cta: "See how it works",
    },
  },
  {
    label: "Solutions",
    columns: [
      {
        title: "By business",
        links: [
          { label: "Salons and barbers", href: "#showcase", description: "Chairs full, no double bookings" },
          { label: "Fitness studios", href: "#showcase", description: "Classes, passes and waitlists" },
          { label: "Health and wellness", href: "#showcase", description: "Intake forms and secure notes" },
          { label: "Tutors and coaches", href: "#showcase", description: "Recurring sessions and packages" },
        ],
      },
      {
        title: "By team size",
        links: [
          { label: "Solo", href: "#pricing", description: "Everything you need to start" },
          { label: "Small teams", href: "#pricing", description: "Shared calendar and staff roles" },
          { label: "Multiple locations", href: "#pricing", description: "One dashboard for every shop" },
        ],
      },
    ],
    feature: {
      title: "Switch in an afternoon",
      description: "Import clients and appointments from your old tool. We handle the move for free.",
      href: "#faq",
      cta: "How switching works",
    },
  },
  {
    label: "Resources",
    columns: [
      {
        title: "Learn",
        links: [
          { label: "Help center", href: "#faq", description: "Guides for every feature" },
          { label: "Small business blog", href: "#", description: "Ideas from owners like you" },
          { label: "Webinars", href: "#", description: "Live sessions every week" },
        ],
      },
      {
        title: "Get help",
        links: [
          { label: "Contact support", href: "#faq", description: "Real people, 7 days a week" },
          { label: "Hire an expert", href: "#", description: "Get set up by a certified pro" },
          { label: "Community", href: "#", description: "Ask other owners anything" },
        ],
      },
    ],
    feature: {
      title: "Support that picks up",
      description: "Chat, email or phone. Median reply under two minutes.",
      href: "#faq",
      cta: "Talk to us",
    },
  },
];

export const HERO = {
  image: heroStudio,
  title: "Your front desk, always open",
  cta: { label: "Get started", href: "#pricing" },
  note: "Free for 14 days. No credit card needed.",
};

export type MockSiteTheme = "salon" | "gym" | "clinic" | "tutor" | "cafe";

export type MockSite = {
  theme: MockSiteTheme;
  name: string;
  nav: string[];
  headline: string;
  tagline: string;
  location: string;
  image: StaticImageData;
  slot: {
    service: string;
    day: string;
    time: string;
  };
};

export const MOCK_SITES: MockSite[] = [
  {
    theme: "gym",
    name: "Northside Strength",
    nav: ["Classes", "Coaches", "Pricing"],
    headline: "Lift heavy. Leave lighter.",
    tagline: "Small-group strength classes in Chicago",
    location: "1418 N Halsted St, Chicago",
    image: siteGym,
    slot: { service: "Barbell basics", day: "Tue, Mar 12", time: "6:30 AM" },
  },
  {
    theme: "salon",
    name: "Lumen",
    nav: ["Services", "Stylists", "Gift cards"],
    headline: "Lumen",
    tagline: "Hair studio · Color specialists",
    location: "Queen St W, Toronto",
    image: siteSalon,
    slot: { service: "Balayage", day: "Thu, Mar 14", time: "11:00 AM" },
  },
  {
    theme: "clinic",
    name: "Juniper Family Clinic",
    nav: ["Care", "Providers", "Insurance"],
    headline: "Care that fits your calendar",
    tagline: "Same-week visits for the whole family",
    location: "Portland, OR",
    image: siteClinic,
    slot: { service: "Annual check-up", day: "Mon, Mar 11", time: "9:15 AM" },
  },
  {
    theme: "tutor",
    name: "Patel Learning",
    nav: ["Subjects", "Results", "Book"],
    headline: "Math that finally clicks",
    tagline: "1:1 tutoring for grades 6–12, online or in person",
    location: "Austin, TX",
    image: siteTutor,
    slot: { service: "Algebra II", day: "Wed, Mar 13", time: "4:00 PM" },
  },
  {
    theme: "cafe",
    name: "Second Cup",
    nav: ["Menu", "Workshops", "Visit"],
    headline: "Coffee classes on Saturdays",
    tagline: "Latte art and home brewing workshops",
    location: "Commercial Dr, Vancouver",
    image: siteCafe,
    slot: { service: "Latte art 101", day: "Sat, Mar 16", time: "10:00 AM" },
  },
];

export const HEADER_CTA = { label: "Get started", href: "#pricing" };
export const HEADER_LOGIN = { label: "Log in", href: "#" };

export type Stat = {
  value: number;
  prefix: string;
  suffix: string;
  decimals: number;
  label: string;
};

export const STATS = {
  intro: "Small businesses across North America run their day on Openhour.",
  items: [
    { value: 120, prefix: "", suffix: "K+", decimals: 0, label: "Businesses booked solid" },
    { value: 9, prefix: "", suffix: "M+", decimals: 0, label: "Appointments every year" },
    { value: 2.4, prefix: "$", suffix: "B", decimals: 1, label: "Paid through Openhour" },
  ] satisfies Stat[],
};

export type FeatureWidget = "booking" | "payments" | "invoices" | "reminders" | "memberships" | "website";

export type Feature = {
  id: FeatureWidget;
  image: StaticImageData;
  tab: string;
  title: string;
  description: string;
  greatFor: string;
  href: string;
};

export const FEATURES = {
  title: "Everything your front desk does",
  subtitle: "Booking, payments and follow-ups in one calm place.",
  items: [
    {
      id: "booking",
      image: featureBooking,
      tab: "Booking",
      title: "Get booked while you sleep",
      description: "Clients pick a time that works, 24/7. Your calendar fills itself.",
      greatFor: "Salons, studios, clinics",
      href: "#pricing",
    },
    {
      id: "payments",
      image: featurePayments,
      tab: "Payments",
      title: "Take deposits up front",
      description: "Cards, Apple Pay and Google Pay. Payouts the next business day.",
      greatFor: "Spas, photographers, trainers",
      href: "#pricing",
    },
    {
      id: "invoices",
      image: featureInvoices,
      tab: "Invoices",
      title: "Invoice in two taps",
      description: "Send branded invoices and see the moment they're paid.",
      greatFor: "Consultants, home services",
      href: "#pricing",
    },
    {
      id: "reminders",
      image: featureReminders,
      tab: "Reminders",
      title: "Cut no-shows in half",
      description: "Automatic texts and emails that clients can confirm in one reply.",
      greatFor: "Dentists, tutors, groomers",
      href: "#pricing",
    },
    {
      id: "memberships",
      image: featureMemberships,
      tab: "Memberships",
      title: "Sell passes and packages",
      description: "Class packs, monthly plans and gift cards that renew on their own.",
      greatFor: "Gyms, yoga, coffee classes",
      href: "#pricing",
    },
    {
      id: "website",
      image: featureWebsite,
      tab: "Website",
      title: "A website that books",
      description: "Describe your business and get a site with booking built in.",
      greatFor: "Anyone starting out",
      href: "#ai-builder",
    },
  ] satisfies Feature[],
};

export type PlatformCard = {
  title: string;
  description: string;
  image: StaticImageData;
};

export const PLATFORM = {
  title: "One platform, no duct tape",
  body: "Openhour replaces the calendar app, the card reader, the reminder service and the website builder. Everything shares one client list, so nothing falls through the cracks.",
  items: [
    { title: "AI receptionist", description: "Answers questions and books clients by text or chat.", image: platformAiReceptionist },
    { title: "Client profiles", description: "Notes, history and preferences in one place.", image: platformClientProfiles },
    { title: "Team calendar", description: "Staff schedules, breaks and time off without the group chat.", image: platformTeamCalendar },
    { title: "Analytics", description: "See busy hours, top services and repeat clients.", image: platformAnalytics },
    { title: "Reviews", description: "Ask happy clients for a review at the right moment.", image: platformReviews },
    { title: "Custom domain", description: "Your name, your link. Free for the first year.", image: platformCustomDomain },
    { title: "Business email", description: "hello@yourstudio.com, set up in a minute.", image: platformBusinessEmail },
    { title: "Mobile app", description: "Run the day from your phone on iOS and Android.", image: platformMobileApp },
  ] satisfies PlatformCard[],
};

export const AI_BUILDER = {
  title: "Describe your business. Get a site that takes bookings.",
  subtitle: "No design skills needed.",
  typedNames: ["Harbor Yoga Studio", "Maple Street Barbers", "Bright Paws Grooming", "Elm & Oak Dental"],
  cards: {
    builder: {
      title: "AI site builder",
      description: "Answer five questions. Openhour writes the copy, picks the photos and sets up booking.",
      cta: { label: "Build with AI", href: "#pricing" },
    },
    templates: {
      title: "Designer templates",
      description: "Start from a layout made for your kind of business, then make it yours.",
      cta: { label: "Browse templates", href: "#pricing" },
    },
  },
};

export type PlanId = "starter" | "growth" | "studio";

export type Plan = {
  id: PlanId;
  name: string;
  description: string;
  monthlyUsd: number;
  annualUsd: number;
  isFeatured: boolean;
  features: string[];
};

export const PRICING = {
  title: "Simple pricing, no surprises",
  subtitle: "Every plan includes online booking, payments and your website. Card fees from 2.6% + 15¢.",
  annualNote: "Save 20%",
  plans: [
    {
      id: "starter",
      name: "Starter",
      description: "For solo pros getting set up",
      monthlyUsd: 19,
      annualUsd: 15,
      isFeatured: false,
      features: ["1 staff calendar", "Online booking and payments", "Email reminders", "AI website on a free domain"],
    },
    {
      id: "growth",
      name: "Growth",
      description: "For busy shops with a small team",
      monthlyUsd: 39,
      annualUsd: 31,
      isFeatured: true,
      features: [
        "Up to 5 staff calendars",
        "Text and email reminders",
        "Memberships and gift cards",
        "AI receptionist",
        "Custom domain included",
      ],
    },
    {
      id: "studio",
      name: "Studio",
      description: "For multiple locations",
      monthlyUsd: 79,
      annualUsd: 63,
      isFeatured: false,
      features: ["Unlimited staff", "Multi-location dashboard", "Advanced analytics", "Priority phone support"],
    },
  ] satisfies Plan[],
};

export type Testimonial = {
  quote: string;
  name: string;
  business: string;
  city: string;
  avatar: StaticImageData;
};

export const TRUSTED = {
  title: "Trusted by 120,000 small businesses",
  testimonials: [
    {
      quote: "No-shows dropped from four a week to almost none. The text reminders paid for the plan in the first month.",
      name: "Maya Okafor",
      business: "Lumen Hair Studio",
      city: "Toronto, ON",
      avatar: avatarMaya,
    },
    {
      quote: "I set up the site on a Sunday night and had six bookings by Monday lunch. I didn't touch a line of code.",
      name: "Dev Patel",
      business: "Patel Learning",
      city: "Austin, TX",
      avatar: avatarDev,
    },
    {
      quote: "Class packs and waitlists finally live in one place. My coaches stopped texting me about the schedule.",
      name: "Jordan Reyes",
      business: "Northside Strength",
      city: "Chicago, IL",
      avatar: avatarJordan,
    },
  ] satisfies Testimonial[],
  avatars: [avatarMaya, avatarDev, avatarJordan, avatarBarista, avatarFlorist],
};

export const HOW_IT_WORKS = {
  title: "How it works",
  steps: [
    { title: "Tell us about your business", body: "Pick your industry, add services and prices. Import clients from a spreadsheet or your old tool." },
    { title: "Get your site and booking page", body: "Openhour builds a site with booking, payments and your hours already set up." },
    { title: "Share your link", body: "Add it to Instagram, Google and your storefront. Clients book in three taps." },
    { title: "Let reminders do the rest", body: "Confirmations, reminders and review requests go out on their own." },
  ],
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ = {
  title: "Frequently asked questions",
  items: [
    {
      question: "Is there really a free trial?",
      answer: "Yes. Every plan is free for 14 days and you don't need a credit card to start. Cancel anytime from settings.",
    },
    {
      question: "Can I move my clients from another booking tool?",
      answer: "Upload a CSV or connect your old account and we'll import clients, services and future appointments. Our team can do it for you at no cost.",
    },
    {
      question: "What does it cost to take payments?",
      answer: "Card payments are 2.6% + 15¢ in the US and 2.7% + 15¢ in Canada. There are no setup or monthly payment fees.",
    },
    {
      question: "Do my clients need an account to book?",
      answer: "No. Clients book with their name, email and phone number. They can save their details for next time if they want to.",
    },
    {
      question: "Can I use my own domain?",
      answer: "Yes. Connect a domain you own, or get one free for the first year on the Growth and Studio plans.",
    },
    {
      question: "Is client data secure?",
      answer: "Data is encrypted in transit and at rest, and payments are processed by a PCI-compliant partner. You own your data and can export it anytime.",
    },
  ] satisfies FaqItem[],
};

export const SUPPORT = {
  title: "Support, 7 days a week",
  options: [
    { title: "Chat", body: "Median reply under two minutes, 6 AM to midnight ET." },
    { title: "Email", body: "help@openhour.example, answered within a few hours." },
    { title: "Phone", body: "Priority line for Studio plans, weekdays 8 AM to 8 PM ET." },
  ],
};

export const FINAL_CTA = {
  title: "Open your doors online today",
  note: "Free for 14 days. Cancel anytime.",
  cta: { label: "Get started", href: "#pricing" },
};

export const FOOTER = {
  tagline: "Your front desk, always open",
  columns: [
    { title: "Product", links: ["Online booking", "Payments", "Invoices", "Reminders", "Memberships", "AI website", "Pricing"] },
    { title: "Solutions", links: ["Salons and barbers", "Fitness studios", "Health and wellness", "Tutors and coaches", "Home services"] },
    { title: "Resources", links: ["Help center", "Blog", "Webinars", "Hire an expert", "System status"] },
    { title: "Company", links: ["About", "Careers", "Press", "Contact", "Instagram", "LinkedIn"] },
  ],
  legal: ["Terms", "Privacy", "Accessibility", "Cookie settings"],
  credit: "Made by Ihor Abovian",
  disclaimer: "Concept project. Openhour is not a real company, and all names, numbers and reviews are illustrative.",
};
