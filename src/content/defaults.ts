import {
  EDUCATION,
  EVENTS,
  EXPERIENCE,
  GALLERY,
  HERO_SLIDES,
  MEMBERSHIPS,
  METRICS,
  PROFILES,
  PUBLICATIONS,
  SETS,
  SKILLS,
} from "@/data/site";
import { DEFAULT_TEXT } from "./text";
import type { ResearchItem, SiteContent } from "./types";

const RESEARCH: ResearchItem[] = [
  {
    key: "microwave",
    title: "Microwave engineering and antennas",
    short: "UWB antennas for microwave imaging",
    text: "Ultra-wideband antenna design, with studies of input impedance and radiation pattern. The main application is microwave imaging for early breast cancer detection, using directional antennas modelled in CST Microwave Studio.",
    tags: ["UWB antennas", "Microwave imaging", "CST Microwave Studio", "Radiation pattern"],
  },
  {
    key: "smart",
    title: "Smart systems and IoT",
    short: "Connected devices that solve local problems",
    text: "Low-cost connected systems built on NodeMCU and Firebase: home control, real-time waste monitoring and fingerprint-based attendance. The same thinking led to Imole De, a patented smart solar energy management system.",
    tags: ["ESP32", "NodeMCU", "Firebase", "GSM alerts", "Biometrics"],
  },
  {
    key: "ai",
    title: "Applied artificial intelligence",
    short: "Crop disease detection and health risk models",
    text: "Deep learning models for tomato and maize leaf disease detection, including lightweight attention-based networks that run on mobile phones in the field. Recent work extends to machine learning for malaria risk assessment.",
    tags: ["CNNs", "Transfer learning", "Knowledge distillation", "Mobile deployment"],
  },
  {
    key: "integrity",
    title: "Information integrity",
    short: "Detecting fake news with ensemble learning",
    text: "Ensemble learning methods that combine several classifiers to detect fake news more reliably, as part of wider work on limiting the spread of digital misinformation.",
    tags: ["Ensemble learning", "BERT", "Naive Bayes", "LIAR dataset"],
  },
  {
    key: "adoption",
    title: "Technology adoption",
    short: "Digital tools and small business performance",
    text: "A study of how digital technology adoption affects the performance of small and medium enterprises in the food, drink and beverage industries in Ondo State, Nigeria.",
    tags: ["SMEs", "Digital adoption", "Survey research", "Ondo State"],
  },
];

/**
 * The content the site ships with. The live site reads saved content from the database
 * and falls back to these values for anything that has not been saved yet.
 */
export const DEFAULTS: SiteContent = {
  text: DEFAULT_TEXT,
  publications: PUBLICATIONS,
  research: RESEARCH,
  gallery: GALLERY.map(({ id, set, caption }) => ({ id, set, caption })),
  albums: Object.entries(SETS)
    .filter(([k]) => k !== "all")
    .map(([key, label]) => ({ key, label })),
  heroSlides: HERO_SLIDES,
  heroRoles: [
  "Lecturer, Computer Engineering",
  "Researcher in microwave engineering",
  "Smart systems and AI",
  "Co-inventor of Imole De",
],
  heroStats: [
  { value: "12", label: "Publications" },
  { value: "1", label: "Granted patent" },
  { value: "5", label: "Research areas" },
],
  partners: [
  "Federal University of Technology, Akure",
  "TETFund",
  "Google",
  "AIM Foundation",
  "Fate Foundation",
  "Innov8 Tech Hub, Abuja",
],
  events: EVENTS,
  education: EDUCATION,
  experience: EXPERIENCE,
  memberships: MEMBERSHIPS,
  skills: SKILLS,
  profiles: PROFILES,
  metrics: METRICS,
  innovationFacts: [
  { k: "Title", v: "Smart Solar Energy Management System" },
  { k: "Type", v: "Business method patent, Federal Republic of Nigeria" },
  { k: "Reference", v: "NG/PT/NC/O/2025/17496" },
  { k: "Granted", v: "27 May 2025" },
  { k: "Inventors", v: "Folasade Dahunsi, Olaide Agbolade, Olayiwola Adesoba, Charles Udekwe" },
],
  innovationSteps: [
  { when: "2024", title: "TETFund innovation program, Abuja", text: "A one-year program with Innov8 Tech Hub in which the FUTA team designed and built the system." },
  { when: "2024", title: "Prototype and exhibition", text: "Imole De shown as a working smart solar energy management system." },
  { when: "27 May 2025", title: "Patent granted", text: "Registered by the Federal Republic of Nigeria under reference NG/PT/NC/O/2025/17496." },
],
  sections: [],
};
