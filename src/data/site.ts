/*
  All site content lives here.
  To add a publication, copy an entry in PUBLICATIONS and edit it.
  To add a photo, upload it to Cloudinary and add an entry to GALLERY.
*/

export type AreaKey = "microwave" | "smart" | "ai" | "integrity" | "adoption";

export const AREAS: Record<AreaKey, string> = {
  microwave: "Microwave and antennas",
  smart: "Smart systems and IoT",
  ai: "Artificial intelligence",
  integrity: "Information integrity",
  adoption: "Technology adoption",
};

export type Publication = {
  year: number;
  title: string;
  authors: string;
  venue: string;
  url: string;
  doi?: string;
  area: AreaKey;
  /** Opening lines of the published abstract, shown faded in the list. */
  preview?: string;
};

const PUBLICATION_LIST: Publication[] = [
  {
    year: 2026,
    title: "Real-Time Smart Waste Monitoring Using IoT Technologies",
    authors: "O. C. Adesoba, S. O. Falade",
    venue: "Journal of Edge Computing, 5(2), 290 to 305",
    url: "https://doi.org/10.55056/jec.1272",
    doi: "10.55056/jec.1272",
    area: "smart",
    preview:
      "In many developing regions, traditional waste management methods face persistent challenges, such as fixed collection schedules, overflowing bins, environmental pollution, and high operational costs. To address these issues, this study presents a smart waste management system (SWMS) that uses Internet of Things (IoT) technologies for real-time monitoring and data-driven decision support. The system integrates an ESP32 microcontroller, an ultrasonic sensor, a GSM module, and a custom Android application.",
  },
  {
    year: 2026,
    title:
      "MultiBranchFusionNet: A Lightweight Attention-Guided Dual-Branch Framework for Tomato Leaf Disease Classification Using Heterogeneous Field and Public Images",
    authors: "O. C. Adesoba, W. O. Apena, F. M. Dahunsi, A. M. Ajayi",
    venue: "AI Systems Engineering, 2(1), 1 to 27",
    url: "https://doi.org/10.64229/1k870c91",
    doi: "10.64229/1k870c91",
    area: "ai",
    preview:
      "Tomato foliar diseases reduce yield, degrade fruit quality, and cause major economic losses, especially in regions such as Nigeria where diagnosis still relies largely on manual visual inspection. Although deep learning has improved automated plant disease recognition, many models are trained on controlled datasets that do not capture field variability. This study presents an attention-guided multi-branch transfer learning framework for tomato leaf disease classification.",
  },
  {
    year: 2026,
    title:
      "Tomato Leaf Disease Classification Using a Mobile-Integrated Deep Learning Framework Based on Custom CNN and ResNet50 Models",
    authors: "O. C. Adesoba, W. O. Apena, F. M. Dahunsi, A. M. Ajayi",
    venue: "International Journal of Synergy in Engineering and Technology, 7(2), 59 to 74",
    url: "https://tatiuc.edu.my/ijset/index.php/ijset/article/view/326",
    area: "ai",
    preview:
      "Tomato leaf diseases pose a significant threat to crop productivity and require timely diagnosis to minimize yield losses and improve disease management. This study developed and validated a mobile-integrated deep learning framework for automated tomato leaf disease classification using a custom convolutional neural network (TDD-Net) and a fine-tuned ResNet50 model.",
  },
  {
    year: 2026,
    title: "An Ensemble-Based Framework for Detecting Fake News and Mitigating Digital Misinformation",
    authors: "W. Lawal, U. Lawal, I. A. Makinde, K. B. Adedeji, B. T. Ayeni, O. F. Awe, et al., O. C. Adesoba",
    venue: "FUTA Journal of Engineering and Engineering Technology, 20 (Special), 135 to 151",
    url: "https://doi.org/10.51459/futajeet.2026.20.special.579",
    doi: "10.51459/futajeet.2026.20.special.579",
    area: "integrity",
    preview:
      "Fake news is considered a serious threat to trust and stability in the digital age. To address this issue, a robust ensemble learning model comprising Naive Bayes, CNN-RNN, and fine-tuned BERT was proposed to detect fake news with improved accuracy and robustness.",
  },
  {
    year: 2025,
    title: "A Deep Learning Approach for Disease Detection in Maize Crops",
    authors: "O. C. Adesoba",
    venue: "IT Journal Research and Development, 10(1), 53 to 66",
    url: "https://doi.org/10.25299/itjrd.2025.22875",
    doi: "10.25299/itjrd.2025.22875",
    area: "ai",
    preview:
      "Maize is a vital global food crop, yet its production faces significant threats from leaf diseases that compromise yield and quality. This research presents the development and deployment of a maize leaf disease classification model using convolutional neural networks with the MobileNetV2 architecture, trained on 12,000 maize leaf images across four classes.",
  },
  {
    year: 2025,
    title: "IoT-Based Home Control System Using NodeMCU and Firebase",
    authors: "P. O. Ayeni, O. C. Adesoba",
    venue: "Journal of Edge Computing, 4(1), 17 to 34",
    url: "https://doi.org/10.55056/jec.814",
    doi: "10.55056/jec.814",
    area: "smart",
    preview:
      "Integrating Internet of Things (IoT) technology in home control systems has led to a significant advancement in the control and monitoring of home appliances and environmental conditions. This study presents the development of an IoT-based home control system that uses the NodeMCU ESP8266 microcontroller to manage several home appliances, connected to a Firebase real-time database.",
  },
  {
    year: 2024,
    title: "Investigations on Input Impedance and Radiation Pattern of a UWB Antenna for Microwave Imaging",
    authors: "O. C. Adesoba, R. O. Taiwo",
    venue: "Qeios (preprint)",
    url: "https://doi.org/10.32388/I6HHU2",
    doi: "10.32388/I6HHU2",
    area: "microwave",
    preview:
      "Investigations carried out on the input impedance and radiation pattern of an ultra-wideband (UWB) antenna are presented in this study. The proposed antenna is fabricated on an FR4 printed circuit board with a rectangular aperture. The fundamental characteristics of the antenna, such as input impedance, return loss, radiation pattern, and realized gain, are obtained.",
  },
  {
    year: 2024,
    title:
      "Digital Technology Adoption and Performance of Small and Medium Enterprises in Food, Drink and Beverages Industries in Ondo State, Nigeria",
    authors: "A. A. Taiwo, O. C. Adesoba, A. A. Kayode",
    venue: "Akungba Journal of Management, 6(1), 167 to 179",
    url: "https://ajm.org.ng/ajm-journal-archives/volume-6-issue-1/digital-technology-adoption-and-performance-of-small-and-medium-enterprises-in-food-drink-and-beverages-industries-in-ondo-state-nigeria/",
    area: "adoption",
    preview:
      "This study focused on digital technology adoption and performance of SMEs in the food, drink and beverages industry in Ondo State, Nigeria. It was carried out in the most highly concentrated business areas in the state using a multi-stage sampling technique, with 400 questionnaires administered to workers and owner-managers.",
  },
  {
    year: 2023,
    title: "Directional UWB Antenna for Breast Cancer Detection",
    authors: "O. C. Adesoba",
    venue: "ITEGAM Journal of Engineering and Technology for Industrial Applications, 9(41), 15 to 31",
    url: "https://doi.org/10.5935/jetia.v9i41.860",
    doi: "10.5935/jetia.v9i41.860",
    area: "microwave",
    preview:
      "A simple and compact ultra-wideband (UWB) antenna is presented. The proposed antenna is fabricated on an FR4 printed circuit board with a rectangular aperture. Two models are presented, the difference being an additional ground plane added to obtain a uni-directional radiation pattern.",
  },
  {
    year: 2026,
    title: "Hybrid Deep Learning Models for Efficient Detection and Classification of Tomato Plant Leaf Diseases",
    authors: "O. C. Adesoba, W. O. Apena, F. M. Dahunsi, A. M. Ajayi",
    venue: "Journal of Artificial Intelligence and System Modelling, 4(01), 18 to 42",
    url: "https://doi.org/10.22034/jaism.2026.552056.1164",
    doi: "10.22034/jaism.2026.552056.1164",
    area: "ai",
    preview:
      "Tomato production in Nigeria is severely affected by diseases such as bacterial spot, early blight, and yellow leaf curl virus, which reduce yields and impose economic burdens on farmers. This study develops a deep learning framework for automated detection and classification of nine common tomato diseases and healthy leaves, integrating transfer learning, ensemble learning, and knowledge distillation.",
  },
  {
    year: 2026,
    title: "A Machine Learning-based Predictive Model for Enhanced Malaria Risk Assessment",
    authors: "O. C. Adesoba",
    venue: "European Journal of Computer Sciences and Informatics, 3(4), 240 to 269",
    url: "https://wisdomgale.com/ejcsi/?mno=328623",
    doi: "10.5455/EJCSI.20260722095601",
    area: "ai",
    preview:
      "Malaria remains a major public health challenge in sub-Saharan Africa, where access to diagnostic facilities is often limited. This study developed a symptom-based machine learning model to predict malaria risk and support early screening in low-resource settings, using 1,303 retrospective outpatient records from hospitals and primary health centres in southwestern Nigeria.",
  },
  {
    year: 2025,
    title: "A Fingerprint-Based Attendance System for Improved Efficiency",
    authors: "O. C. Adesoba, I. M. Joseph",
    venue: "ITEGAM Journal of Engineering and Technology for Industrial Applications, 11(51), 9 to 19",
    url: "https://doi.org/10.5935/jetia.v11i51.1305",
    doi: "10.5935/jetia.v11i51.1305",
    area: "smart",
    preview:
      "This paper presents the design and implementation of a fingerprint-based attendance system to address challenges in lecture attendance monitoring in developing countries. Leveraging a handheld fingerprint sensor, the proposed system streamlines attendance recording, eliminating manual collection inefficiencies and enhancing record reliability.",
  },
];

/** Newest first. */
export const PUBLICATIONS = [...PUBLICATION_LIST].sort((a, b) => b.year - a.year);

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
  "v1796223838/IMG_6513",
  "v1796223838/IMG_3527",
  "v1796223837/IMG_3249",
  "v1796223837/IMG_6472",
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

/* Scholarly metrics from Google Scholar, read 2 December 2026. Update by hand. */
export const METRICS = { citations: 58, hIndex: 3, i10: 1, publications: 12, asOf: "December 2026" };

export const EDUCATION = [
  {
    degree: "M.Sc. Wireless Mobile Communication Systems Engineering",
    school: "University of Greenwich, United Kingdom",
    years: "2013 to 2014",
    note: "Graduated with Distinction",
  },
  {
    degree: "B.Eng. Electrical and Electronics Engineering",
    school: "Federal University of Technology, Akure",
    years: "2005 to 2010",
  },
];

export const EXPERIENCE = [
  {
    role: "Lecturer",
    org: "Department of Computer Engineering, Federal University of Technology, Akure",
    years: "2023 to present",
    text: "Teaching, research and supervision in computer engineering, with research in communication engineering, smart systems and AI.",
  },
  {
    role: "Senior System Programmer",
    org: "Federal University of Technology, Akure",
    years: "2023 to present",
    text: "Systems and software support at the university.",
  },
  {
    role: "System Programmer",
    org: "Federal University of Technology, Akure",
    years: "From 2020",
    text: "Joined FUTA in July 2020.",
  },
];

export const MEMBERSHIPS = [
  { body: "Council for the Regulation of Engineering in Nigeria (COREN)", status: "Registered Electrical Engineer", year: "2024" },
  { body: "Nigerian Society of Engineers (NSE)", status: "Registered Member", year: "2025" },
  { body: "Institution of Engineering and Technology (IET)", status: "Member", year: "2013" },
];

export const SKILLS = [
  "Communication engineering",
  "Microwave and antenna design",
  "CST Microwave Studio",
  "Digital system design with VHDL",
  "C programming",
  "Operating systems",
  "IoT and embedded systems",
  "Deep learning",
  "Software development life cycle",
  "Research methods",
  "Academic leadership",
];

export const EVENTS = [
  {
    title: "Africa AI Upskilling Program, Train-the-Trainer",
    place: "Lagos, Nigeria",
    kind: "Training",
    partners: "Google, AIM Foundation, Fate Foundation",
    text: "A Train-the-Trainer session sponsored by Google in collaboration with the AIM and Fate foundations. The program trains educators to teach practical AI skills in their own institutions.",
    image: "v1796223840/IMG_6773.jpg",
  },
  {
    title: "TETFund Innovation Program",
    place: "Abuja, Nigeria",
    kind: "Innovation program, 2024",
    partners: "TETFund, Innov8 Tech Hub",
    text: "A one-year program in which a FUTA team developed Imole De, a smart solar energy management system later patented in Nigeria.",
    image: "v1796223837/IMG_3321.jpg",
  },
  {
    title: "Imole De exhibition",
    place: "Nigeria",
    kind: "Exhibition",
    partners: "FUTA innovation team",
    text: "Imole De on display as a working smart solar energy management system.",
    image: "v1796223839/IMG_4868",
  },
];
