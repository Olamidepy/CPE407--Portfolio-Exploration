import type { PageKey } from "./types";

type TextField = { key: string; label: string; page: PageKey | "site"; long?: boolean; image?: boolean; value: string };

/**
 * Every editable line of copy on the site, with its default wording.
 * Wrap words in **double stars** to show them in white inside a paragraph.
 */
export const TEXT_FIELDS: TextField[] = [
  // Site wide
  { page: "site", key: "portrait", label: "Portrait photo", image: true, value: "v1796223840/IMG_5607.jpg" },
  { page: "site", key: "email", label: "Email address", value: "ocadesoba@gmail.com" },
  { page: "site", key: "footer.address", label: "Footer address", long: true, value: "Department of Computer Engineering, Federal University of Technology, Akure, Ondo State, Nigeria." },
  { page: "site", key: "footer.name", label: "Footer copyright name", value: "Engr. O. C. Adesoba" },

  // Home
  { page: "home", key: "hero.kicker", label: "Hero small label", value: "Meet" },
  { page: "home", key: "hero.name1", label: "Hero name, first line", value: "Engr. O. C." },
  { page: "home", key: "hero.name2", label: "Hero name, second line", value: "Adesoba" },
  { page: "home", key: "hero.pill", label: "Hero pill, highlighted words", value: "Imole De" },
  { page: "home", key: "hero.pillLead", label: "Hero pill, lead words", value: "Co-inventor of" },
  { page: "home", key: "home.about.title", label: "About heading", value: "Engineer, lecturer" },
  { page: "home", key: "home.about.muted", label: "About heading, grey part", value: "and researcher" },
  {
    page: "home",
    key: "home.about.p1",
    label: "About paragraph 1",
    long: true,
    value:
      "Engr. Olayiwola Charles Adesoba lectures in the Department of Computer Engineering at the Federal University of Technology, Akure. He holds an M.Sc. in Wireless Mobile Communication Systems Engineering from the University of Greenwich, earned with Distinction, and is a COREN registered electrical engineer.",
  },
  {
    page: "home",
    key: "home.about.p2",
    label: "About paragraph 2",
    long: true,
    value:
      "His work runs from ultra-wideband antennas for microwave imaging to IoT systems and deep learning for crop disease detection. He is a co-inventor of Imole De, a patented smart solar energy management system.",
  },
  { page: "home", key: "home.research.title", label: "Research heading", value: "Five areas," },
  { page: "home", key: "home.research.muted", label: "Research heading, grey part", value: "one practical aim" },
  { page: "home", key: "home.band.kicker", label: "Closing band, small line", value: "Collaboration, supervision or speaking" },
  { page: "home", key: "home.band.title", label: "Closing band heading", value: "Let us work together." },

  // About
  { page: "about", key: "about.title", label: "Page heading", value: "Engr. Olayiwola" },
  { page: "about", key: "about.muted", label: "Page heading, grey part", value: "Charles Adesoba" },
  { page: "about", key: "about.intro", label: "Intro line", long: true, value: "Lecturer and researcher, Department of Computer Engineering, Federal University of Technology, Akure." },
  {
    page: "about",
    key: "about.p1",
    label: "Biography paragraph 1",
    long: true,
    value:
      "**Engr. Olayiwola Charles Adesoba** is a lecturer and researcher in the Department of Computer Engineering at the Federal University of Technology, Akure (FUTA). The research sits in communication engineering, with interests in microwave engineering, smart systems and artificial intelligence.",
  },
  {
    page: "about",
    key: "about.p2",
    label: "Biography paragraph 2",
    long: true,
    value:
      "Engr. Adesoba holds an M.Sc. in Wireless Mobile Communication Systems Engineering from the University of Greenwich, completed with Distinction, and a B.Eng. in Electrical and Electronics Engineering from FUTA. Before joining the academic staff in 2023, Engr. Adesoba worked as a System Programmer at the university from 2020 and still serves as a Senior System Programmer.",
  },
  {
    page: "about",
    key: "about.p3",
    label: "Biography paragraph 3",
    long: true,
    value:
      "Recent work covers ultra-wideband antennas for microwave imaging, IoT systems for homes, waste monitoring and attendance, and deep learning models for crop disease and malaria risk. Engr. Adesoba is a co-inventor of Imole De, a smart solar energy management system patented in Nigeria in 2025, and a registered engineer with COREN.",
  },
  { page: "about", key: "about.location", label: "Photo caption, left", value: "Akure, Nigeria" },
  { page: "about", key: "about.badge", label: "Photo caption, right", value: "COREN registered" },
  { page: "about", key: "about.skills.intro", label: "Skills intro", long: true, value: "Areas of technical skill drawn from teaching, research and the professional record." },
  { page: "about", key: "about.secondary", label: "Secondary education line", value: "Secondary education: Federal Government College, Ikirun" },

  // Research
  { page: "research", key: "research.title", label: "Page heading", value: "Research" },
  { page: "research", key: "research.muted", label: "Page heading, grey part", value: "areas" },
  {
    page: "research",
    key: "research.intro",
    label: "Intro line",
    long: true,
    value:
      "Work across communication engineering, embedded systems and applied machine learning, usually aimed at problems that matter locally: health, farming, energy and small business.",
  },

  // Publications
  { page: "publications", key: "publications.title", label: "Page heading", value: "Publications" },
  { page: "publications", key: "publications.muted", label: "Page heading, grey part", value: "and citations" },
  { page: "publications", key: "publications.intro", label: "Intro line", long: true, value: "Journal articles and preprints in microwave engineering, smart systems and applied artificial intelligence." },

  // Innovation
  { page: "innovation", key: "innovation.title", label: "Page heading", value: "From research" },
  { page: "innovation", key: "innovation.muted", label: "Page heading, grey part", value: "to a patent" },
  {
    page: "innovation",
    key: "innovation.intro",
    label: "Intro line",
    long: true,
    value: "Imole De is a smart solar energy management system developed by a FUTA team, with Engr. Adesoba as one of four inventors.",
  },
  { page: "innovation", key: "innovation.name", label: "Innovation name", value: "Imole De" },
  { page: "innovation", key: "innovation.meaning", label: "Name meaning", value: "Yoruba for \"the light has come\"" },
  {
    page: "innovation",
    key: "innovation.body",
    label: "Description",
    long: true,
    value:
      "A smart solar energy management system developed by a FUTA team during a one-year TETFund innovation program in Abuja in 2024. The system was registered as a patent by the Federal Republic of Nigeria in 2025.",
  },

  // Events
  { page: "events", key: "events.title", label: "Page heading", value: "Training, programs" },
  { page: "events", key: "events.muted", label: "Page heading, grey part", value: "and exhibitions" },
  { page: "events", key: "events.intro", label: "Intro line", long: true, value: "Programs and events where the work has been taught, built or shown." },
  { page: "events", key: "events.feature.title", label: "Featured event heading (beside the video)", value: "Africa AI Upskilling Program" },
  { page: "events", key: "events.feature.badge", label: "Featured event tag", value: "Train-the-Trainer" },

  // Gallery
  { page: "gallery", key: "gallery.title", label: "Page heading", value: "In" },
  { page: "gallery", key: "gallery.muted", label: "Page heading, grey part", value: "pictures" },
  { page: "gallery", key: "gallery.intro", label: "Intro line", long: true, value: "Photos from Imole De, the TETFund program in Abuja and the AI upskilling session in Lagos." },

  // Contact
  {
    page: "contact",
    key: "contact.intro",
    label: "Intro line",
    long: true,
    value: "For research collaboration, student supervision or speaking requests, reach out by email or through any of the profiles below.",
  },
];

export const DEFAULT_TEXT: Record<string, string> = Object.fromEntries(TEXT_FIELDS.map((f) => [f.key, f.value]));
