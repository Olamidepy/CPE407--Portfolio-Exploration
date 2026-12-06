import type { AreaKey, Profile, Publication } from "@/data/site";

export type { AreaKey, Profile, Publication };

export type Shot = { id: string; set: string; caption: string };
export type Album = { key: string; label: string };
export type Stat = { value: string; label: string };
export type ResearchItem = { key: AreaKey; title: string; short: string; text: string; tags: string[] };
export type EventItem = { title: string; place: string; kind: string; partners: string; text: string; image: string };
export type Education = { degree: string; school: string; years: string; note?: string };
export type Experience = { role: string; org: string; years: string; text: string };
export type Membership = { body: string; status: string; year: string };
export type Metrics = { citations: number; hIndex: number; i10: number; publications: number; asOf: string };
export type Fact = { k: string; v: string };
export type Step = { when: string; title: string; text: string };

export const PAGES = {
  home: "Home",
  about: "About",
  research: "Research",
  publications: "Publications",
  innovation: "Innovation",
  events: "Events",
  gallery: "Gallery",
  contact: "Contact",
} as const;
export type PageKey = keyof typeof PAGES;

export const LAYOUTS = {
  text: "Text",
  cards: "Cards",
  gallery: "Photo gallery",
  timeline: "Timeline",
} as const;
export type Layout = keyof typeof LAYOUTS;

export type SectionItem = { title: string; subtitle: string; text: string; image: string; link: string };

/** A section the lecturer adds from the admin panel, shown at the end of a page. */
export type CustomSection = {
  id: string;
  page: PageKey;
  layout: Layout;
  eyebrow: string;
  title: string;
  muted: string;
  body: string;
  items: SectionItem[];
  hidden: boolean;
};

export type SiteContent = {
  text: Record<string, string>;
  publications: Publication[];
  research: ResearchItem[];
  gallery: Shot[];
  albums: Album[];
  heroSlides: string[];
  heroRoles: string[];
  heroStats: Stat[];
  partners: string[];
  events: EventItem[];
  education: Education[];
  experience: Experience[];
  memberships: Membership[];
  skills: string[];
  profiles: Profile[];
  metrics: Metrics;
  innovationFacts: Fact[];
  innovationSteps: Step[];
  sections: CustomSection[];
};

export type ContentKey = keyof SiteContent;
