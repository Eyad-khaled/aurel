import type { NavItem, Service, TeamMember } from "@/types";
import { IMAGES as I } from "./images";

export const SITE = {
  name: "AUREL",
  tagline: "Beyond the address.",
  description:
    "AUREL is a private real estate advisory for exceptional homes and property investments in New Cairo, Sheikh Zayed, the North Coast, Dubai and London.",
  email: "private@aurel.estate",
  phone: "+20 2 2480 1100",
  founded: 2011,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Properties", href: "/properties" },
  { label: "Locations", href: "/locations" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];

export const SOCIAL_LINKS: NavItem[] = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Vimeo", href: "https://vimeo.com/" },
];

export const OFFICES = [
  {
    city: "Cairo",
    address: ["Building 14, Street 90", "Fifth Settlement, New Cairo"],
    phone: "+20 2 2480 1100",
    hours: "Sun – Thu · 10:00 – 19:00",
    timezone: "Africa/Cairo",
  },
  {
    city: "Dubai",
    address: ["Gate Village 6, Level 3", "DIFC, Dubai"],
    phone: "+971 4 401 2200",
    hours: "Mon – Fri · 09:00 – 18:00",
    timezone: "Asia/Dubai",
  },
  {
    city: "London",
    address: ["28 Mount Street", "Mayfair, London W1K"],
    phone: "+44 20 7946 0300",
    hours: "Mon – Fri · 09:00 – 18:00",
    timezone: "Europe/London",
  },
] as const;

export const INVESTMENT_STATS = [
  { value: 2.4, decimals: 1, prefix: "$", suffix: "B", label: "Property value advised since 2011" },
  { value: 340, decimals: 0, prefix: "", suffix: "+", label: "Private transactions completed" },
  { value: 7.2, decimals: 1, prefix: "", suffix: "%", label: "Average gross yield, income portfolios" },
  { value: 41, decimals: 0, prefix: "", suffix: "%", label: "Of sales concluded off-market" },
] as const;

export const SERVICES: Service[] = [
  {
    number: "01",
    title: "Private Acquisition",
    summary: "We search, assess and negotiate on your behalf, publicly and off-market.",
    points: ["Brief and search strategy", "Off-market access", "Independent valuation", "Negotiation and completion"],
  },
  {
    number: "02",
    title: "Discreet Sales",
    summary: "Curated campaigns that protect value, privacy and the story of your home.",
    points: ["Pricing strategy", "Editorial photography and film", "Private buyer network", "Confidential viewings"],
  },
  {
    number: "03",
    title: "Investment Advisory",
    summary: "Cross-border portfolios built for yield, growth and capital preservation.",
    points: ["Market and currency analysis", "Yield modelling", "Portfolio construction", "Exit planning"],
  },
  {
    number: "04",
    title: "Development Consultancy",
    summary: "Positioning, design and sales strategy for premium residential schemes.",
    points: ["Site and market feasibility", "Architect selection", "Product and pricing", "Launch strategy"],
  },
  {
    number: "05",
    title: "Portfolio Management",
    summary: "Ongoing stewardship of homes and income properties across jurisdictions.",
    points: ["Leasing and tenant care", "Maintenance and upgrades", "Reporting", "Concierge for owners"],
  },
];

export const TEAM: TeamMember[] = [
  {
    name: "Karim Hassan",
    role: "Founder & Managing Partner",
    office: "Cairo",
    bio: "Founded AUREL in 2011 after a decade in private banking. Advises families on their most significant property decisions.",
    portrait: I.karim,
  },
  {
    name: "Layla Mansour",
    role: "Head of Private Clients",
    office: "Cairo",
    bio: "Leads AUREL's off-market practice and the firm's relationships with private families across the region.",
    portrait: I.layla,
  },
  {
    name: "James Whitford",
    role: "Director, London",
    office: "London",
    bio: "Twenty years in prime central London, specialising in period houses and lateral apartments.",
    portrait: I.james,
  },
  {
    name: "Nour El-Sayed",
    role: "Head of Investment Advisory",
    office: "Cairo",
    bio: "Former analyst at a regional investment bank. Builds cross-border income portfolios for international clients.",
    portrait: I.nour,
  },
  {
    name: "Omar Farouk",
    role: "Director, Dubai",
    office: "Dubai",
    bio: "Opened AUREL's Dubai office in 2018. Known for his network across the Palm and Emirates Hills.",
    portrait: I.omar,
  },
  {
    name: "Sofia Lindqvist",
    role: "Head of Design & Development",
    office: "London",
    bio: "Architect by training. Advises developers and private clients on design, materials and planning.",
    portrait: I.sofia,
  },
];

export const PRINCIPLES = [
  {
    title: "Fewer, better homes",
    text: "We represent a limited number of properties at any time, chosen for architecture, location and enduring value.",
  },
  {
    title: "Advice before transaction",
    text: "Our advisors are measured on the quality of their counsel, not on the volume of their sales.",
  },
  {
    title: "Discretion by default",
    text: "Many of our clients and properties never appear in public. Confidentiality is part of our process, not an option.",
  },
] as const;

export const APPROACH_STEPS = [
  { title: "Listen", text: "Every engagement begins with a conversation about life, family and ambition, not square metres." },
  { title: "Curate", text: "We present a short, considered selection, often including homes that are not on the market." },
  { title: "Advise", text: "Independent valuation, legal and tax coordination, and honest counsel at every step." },
  { title: "Steward", text: "Our relationship continues after completion: management, renovation, and the next move." },
] as const;

export const INQUIRY_TYPES = [
  { value: "buying", label: "Buying a home" },
  { value: "selling", label: "Selling a property" },
  { value: "investment", label: "Investment advisory" },
  { value: "development", label: "Development consultancy" },
  { value: "other", label: "Something else" },
] as const;

export const BUDGET_RANGES = [
  { value: "under-1m", label: "Under $1M" },
  { value: "1m-3m", label: "$1M – $3M" },
  { value: "3m-10m", label: "$3M – $10M" },
  { value: "10m-plus", label: "$10M +" },
  { value: "undisclosed", label: "Prefer not to say" },
] as const;
