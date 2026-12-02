/*
  Site content lives here. To add a publication, copy one entry in
  PUBLICATIONS and edit it. To add a photo, add an entry to GALLERY.
*/

const CLOUD = "https://res.cloudinary.com/qeb7mup6";

/* Build a Cloudinary image URL. HEIC uploads are served as jpg/webp by f_auto. */
function cld(id, t) {
  const tx = ["f_auto", "q_auto", t].filter(Boolean).join(",");
  return `${CLOUD}/image/upload/${tx}/${id}`;
}

const AREAS = {
  iot: "IoT & Edge",
  dl: "Deep Learning",
  antenna: "Antennas & Imaging",
  ai: "Information Integrity",
  adoption: "Digital Adoption",
  other: "Other work",
};

const PUBLICATIONS = [
  {
    year: 2026,
    title: "Real-Time Smart Waste Monitoring Using IoT Technologies",
    authors: "O. C. Adesoba, S. O. Falade",
    venue: "Journal of Edge Computing, 5(2), pp. 290 to 305",
    url: "https://doi.org/10.55056/jec.1272",
    doi: "10.55056/jec.1272",
    area: "iot",
  },
  {
    year: 2026,
    title:
      "MultiBranchFusionNet: A Lightweight Attention-Guided Dual-Branch Framework for Tomato Leaf Disease Classification Using Heterogeneous Field and Public Images",
    authors: "O. C. Adesoba, W. O. Apena, F. M. Dahunsi, A. M. Ajayi",
    venue: "AI Systems Engineering, 2(1)",
    url: "https://doi.org/10.64229/1k870c91",
    doi: "10.64229/1k870c91",
    area: "dl",
  },
  {
    year: 2026,
    title:
      "Tomato Leaf Disease Classification Using a Mobile-Integrated Deep Learning Framework Based on Custom CNN and ResNet50 Models",
    authors: "O. C. Adesoba, W. O. Apena, F. M. Dahunsi, A. M. Ajayi",
    venue: "International Journal of Synergy in Engineering and Technology, 7(2), pp. 59 to 74",
    url: "https://tatiuc.edu.my/ijset/index.php/ijset/article/view/326/209",
    area: "dl",
  },
  {
    year: 2026,
    title:
      "An Ensemble-Based Framework for Detecting Fake News and Mitigating Digital Misinformation",
    authors: "W. Lawal, U. Lawal, I. A. Makinde, et al., O. C. Adesoba",
    venue: "FUTA Journal of Engineering and Engineering Technology, 20 (Special), pp. 135 to 151",
    url: "https://doi.org/10.51459/futajeet.2026.20.special.579",
    doi: "10.51459/futajeet.2026.20.special.579",
    area: "ai",
  },
  {
    year: 2025,
    title: "IoT-Based Home Control System Using NodeMCU and Firebase",
    authors: "P. O. Ayeni, O. C. Adesoba",
    venue: "Journal of Edge Computing, 4(1), pp. 17 to 34",
    url: "https://doi.org/10.55056/jec.814",
    doi: "10.55056/jec.814",
    area: "iot",
  },
  {
    year: 2024,
    title:
      "Investigations on Input Impedance and Radiation Pattern of a UWB Antenna for Microwave Imaging",
    authors: "O. C. Adesoba, et al.",
    venue: "Qeios (preprint)",
    url: "https://doi.org/10.32388/I6HHU2",
    doi: "10.32388/I6HHU2",
    area: "antenna",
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
    year: null,
    title: "Directional UWB Antenna for Breast Cancer Detection",
    authors: "O. C. Adesoba, et al.",
    venue: "ITEGAM Journal of Engineering and Technology for Industrial Applications (ITEGAM-JETIA)",
    url: "https://itegam-jetia.org/journal/index.php/jetia/en/article/view/860/564",
    area: "antenna",
  },
  /* The four entries below still need their titles confirmed. */
  {
    year: null,
    title: "Journal article in ITEGAM-JETIA",
    authors: "O. C. Adesoba, et al.",
    venue: "ITEGAM Journal of Engineering and Technology for Industrial Applications",
    url: "https://itegam-jetia.org/journal/index.php/jetia/en/article/view/1305/940",
    area: "other",
    pending: true,
  },
  {
    year: null,
    title: "Journal article in IT Journal Research and Development",
    authors: "O. C. Adesoba, et al.",
    venue: "IT Journal Research and Development, Universitas Islam Riau",
    url: "https://journal.uir.ac.id/index.php/ITJRD/article/view/22875/8519",
    area: "other",
    pending: true,
  },
  {
    year: null,
    title: "Journal article in JAISM",
    authors: "O. C. Adesoba, et al.",
    venue: "Journal of Artificial Intelligence and System Modelling (Bilijipub)",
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

/*
  Gallery. "set" drives the filter pills.
  imole = Imole De device and exhibition, abuja = TETFund program, lagos = Train-the-Trainer.
*/
const GALLERY = [
  { id: "v1796223839/IMG_4775.jpg", set: "imole", caption: "Imole De, the smart solar energy system", size: "wide" },
  { id: "v1796223839/IMG_4868", set: "imole", caption: "Imole De on show at the exhibition" },
  { id: "v1796223837/IMG_3321.jpg", set: "abuja", caption: "TETFund innovation program, Abuja, 2024", size: "tall" },
  { id: "v1796223837/IMG_3249", set: "abuja", caption: "During the TETFund program, Abuja" },
  { id: "v1796223838/IMG_3536", set: "abuja", caption: "Abuja, 2024" },
  { id: "v1796223840/IMG_6773.jpg", set: "lagos", caption: "Train-the-Trainer, Lagos", size: "wide" },
  { id: "v1796223840/IMG_6685", set: "lagos", caption: "Africa AI Upskilling Program, Lagos" },
  { id: "v1796223837/IMG_6471", set: "lagos", caption: "With fellow trainers, Lagos", size: "tall" },
  { id: "v1796223836/IMG_6437.JPG.jpg", set: "lagos", caption: "Train-the-Trainer cohort, Lagos" },
];

const SETS = { all: "Everything", imole: "Imole De", abuja: "TETFund, Abuja", lagos: "AI Upskilling, Lagos" };
