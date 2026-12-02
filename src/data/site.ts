/*
  All site content lives here.
  To add a publication, copy an entry in PUBLICATIONS and edit it.
  To add a photo, upload it to Cloudinary and add an entry to GALLERY.
*/

export type AreaKey = "microwave" | "smart" | "ai" | "integrity" | "adoption" | "other";

export const AREAS: Record<AreaKey, string> = {
  microwave: "Microwave and antennas",
  smart: "Smart systems and IoT",
  ai: "Artificial intelligence",
  integrity: "Information integrity",
  adoption: "Technology adoption",
  other: "Other",
};

export type Publication = {
  year: number | null;
  title: string;
  authors: string;
  venue: string;
  url: string;
  doi?: string;
  area: AreaKey;
  pending?: boolean;
};

export const PUBLICATIONS: Publication[] = [
  {
    year: 2026,
    title: "Real-Time Smart Waste Monitoring Using IoT Technologies",
    authors: "O. C. Adesoba, S. O. Falade",
    venue: "Journal of Edge Computing, 5(2), 290 to 305",
    url: "https://doi.org/10.55056/jec.1272",
    doi: "10.55056/jec.1272",
    area: "smart",
  },
  {
    year: 2026,
    title:
      "MultiBranchFusionNet: A Lightweight Attention-Guided Dual-Branch Framework for Tomato Leaf Disease Classification Using Heterogeneous Field and Public Images",
    authors: "O. C. Adesoba, W. O. Apena, F. M. Dahunsi, A. M. Ajayi",
    venue: "AI Systems Engineering, 2(1)",
    url: "https://doi.org/10.64229/1k870c91",
    doi: "10.64229/1k870c91",
    area: "ai",
  },
  {
    year: 2026,
    title:
      "Tomato Leaf Disease Classification Using a Mobile-Integrated Deep Learning Framework Based on Custom CNN and ResNet50 Models",
    authors: "O. C. Adesoba, W. O. Apena, F. M. Dahunsi, A. M. Ajayi",
    venue: "International Journal of Synergy in Engineering and Technology, 7(2), 59 to 74",
    url: "https://tatiuc.edu.my/ijset/index.php/ijset/article/view/326/209",
    area: "ai",
  },
  {
    year: 2026,
    title: "An Ensemble-Based Framework for Detecting Fake News and Mitigating Digital Misinformation",
    authors: "W. Lawal, U. Lawal, I. A. Makinde, et al., O. C. Adesoba",
    venue: "FUTA Journal of Engineering and Engineering Technology, 20 (Special), 135 to 151",
    url: "https://doi.org/10.51459/futajeet.2026.20.special.579",
    doi: "10.51459/futajeet.2026.20.special.579",
    area: "integrity",
  },
  {
    year: 2025,
    title: "A Deep Learning Approach for Disease Detection in Maize Crops",
    authors: "O. C. Adesoba, et al.",
    venue: "IT Journal Research and Development, Universitas Islam Riau",
    url: "https://journal.uir.ac.id/index.php/ITJRD/article/view/22875/8519",
    area: "ai",
  },
  {
    year: 2025,
    title: "IoT-Based Home Control System Using NodeMCU and Firebase",
    authors: "P. O. Ayeni, O. C. Adesoba",
    venue: "Journal of Edge Computing, 4(1), 17 to 34",
    url: "https://doi.org/10.55056/jec.814",
    doi: "10.55056/jec.814",
    area: "smart",
  },
  {
    year: 2024,
    title: "Investigations on Input Impedance and Radiation Pattern of a UWB Antenna for Microwave Imaging",
    authors: "O. C. Adesoba, et al.",
    venue: "Qeios (preprint)",
    url: "https://doi.org/10.32388/I6HHU2",
    doi: "10.32388/I6HHU2",
    area: "microwave",
  },
  {
    year: 2024,
    title:
      "Digital Technology Adoption and Performance of Small and Medium Enterprises in Food, Drink and Beverages Industries in Ondo State, Nigeria",
    authors: "A. A. Taiwo, O. C. Adesoba, A. A. Kayode",
    venue: "Akungba Journal of Management, 6(1)",
    url: "https://ajm.org.ng/ajm-journal-archives/volume-6-issue-1/digital-technology-adoption-and-performance-of-small-and-medium-enterprises-in-food-drink-and-beverages-industries-in-ondo-state-nigeria/",
    area: "adoption",
  },
  {
    year: 2023,
    title: "Directional UWB Antenna for Breast Cancer Detection",
    authors: "O. C. Adesoba, et al.",
    venue: "ITEGAM Journal of Engineering and Technology for Industrial Applications",
    url: "https://itegam-jetia.org/journal/index.php/jetia/en/article/view/860/564",
    area: "microwave",
  },
  /* Titles for the three entries below are still being confirmed. */
  {
    year: null,
    title: "Article in ITEGAM-JETIA",
    authors: "O. C. Adesoba, et al.",
    venue: "ITEGAM Journal of Engineering and Technology for Industrial Applications",
    url: "https://itegam-jetia.org/journal/index.php/jetia/en/article/view/1305/940",
    area: "other",
    pending: true,
  },
  {
    year: null,
    title: "Article in JAISM",
    authors: "O. C. Adesoba, et al.",
    venue: "Journal of Artificial Intelligence and System Modelling",
    url: "https://jaism.bilijipub.com/article_242126_d32a856fa7597f7843aa56ff9914c04c.pdf",
    area: "other",
    pending: true,
  },
  {
    year: null,
    title: "Full-text journal article",
    authors: "O. C. Adesoba, et al.",
    venue: "Published via ejManager",
    url: "https://www.ejmanager.com/fulltextpdf.php?mno=328623",
    area: "other",
    pending: true,
  },
];

export type GallerySet = "imole" | "abuja" | "lagos";

export const SETS: Record<"all" | GallerySet, string> = {
  all: "All",
  imole: "Imole De",
  abuja: "TETFund, Abuja",
  lagos: "AI Upskilling, Lagos",
};

export type Shot = { id: string; set: GallerySet; caption: string; span?: "wide" | "tall" };

export const GALLERY: Shot[] = [
  { id: "v1796223839/IMG_4775.jpg", set: "imole", caption: "Imole De, smart solar energy management system", span: "wide" },
  { id: "v1796223839/IMG_4868", set: "imole", caption: "Imole De at the exhibition" },
  { id: "v1796223837/IMG_3321.jpg", set: "abuja", caption: "TETFund innovation program, Abuja, 2024", span: "tall" },
  { id: "v1796223837/IMG_3249", set: "abuja", caption: "TETFund innovation program, Abuja" },
  { id: "v1796223838/IMG_3536", set: "abuja", caption: "Abuja, 2024" },
  { id: "v1796223840/IMG_6773.jpg", set: "lagos", caption: "Train-the-Trainer session, Lagos", span: "wide" },
  { id: "v1796223840/IMG_6685", set: "lagos", caption: "Africa AI Upskilling Program, Lagos" },
  { id: "v1796223837/IMG_6471", set: "lagos", caption: "Trainers at the Lagos session", span: "tall" },
  { id: "v1796223836/IMG_6437.JPG.jpg", set: "lagos", caption: "Train-the-Trainer cohort, Lagos" },
];

export const HERO_IMAGE = "v1796223840/IMG_5607.jpg";

/* Photos the hero cycles through, in order. Swap IDs here to change them. */
export const HERO_SLIDES = [
  HERO_IMAGE,
  "v1796223838/IMG_3536",
  "v1796223836/IMG_6437.JPG.jpg",
  "v1796223837/IMG_3249",
  "v1796223840/IMG_6685",
];
export const VIDEO = "v1796224790/IMG_6755";

export type Profile = { name: string; handle: string; url: string; icon: "researchgate" | "scholar" | "linkedin" | "futa" | "instagram" | "facebook" };

export const PROFILES: Profile[] = [
  { name: "ResearchGate", handle: "Olayiwola-Adesoba", url: "https://www.researchgate.net/profile/Olayiwola-Adesoba", icon: "researchgate" },
  { name: "Google Scholar", handle: "Citations", url: "https://scholar.google.com/citations?user=-TW3JmAAAAAJ&hl=en", icon: "scholar" },
  { name: "LinkedIn", handle: "olayiwola-adesoba", url: "https://www.linkedin.com/in/olayiwola-adesoba-aa049b63/", icon: "linkedin" },
  { name: "FUTA", handle: "Staff profile", url: "https://cpe.futa.edu.ng/home/profile/5052", icon: "futa" },
  { name: "Instagram", handle: "@engr_hollayiwolar", url: "https://www.instagram.com/engr_hollayiwolar", icon: "instagram" },
  { name: "Facebook", handle: "Hollayiwolar", url: "https://web.facebook.com/Hollayiwolar", icon: "facebook" },
];
