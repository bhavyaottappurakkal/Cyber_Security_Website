import { useEffect, useState } from "react";
import { RESEARCH_AREAS, RESEARCH_CATEGORIES } from "./researchData";
import { PROJECTS_DATA, PROJECT_CATEGORIES, WHITEPAPERS } from "./projectsData";
import {
  PUBLICATIONS_DATA,
  PUBLICATION_TYPES,
  PUBLICATION_YEARS,
} from "./publicationsData";
import { DEFAULT_CONTACT_CONTENT } from "./contactData";
import { DEFAULT_NEWS_ITEMS, DEFAULT_EVENT_ITEMS } from "../pages/NewsEvents";
import { FACULTY_PROFILES } from "./peopleData";

export const SITE_CMS_KEY = "cyberSiteCmsV2";
export const SITE_CMS_EVENT = "cyberSiteCmsUpdated";

export const DEFAULT_NAV_ITEMS = [
  { key: "home", label: "Home", targetId: "home", path: "/", hidden: false, children: [] },
  {
    key: "about",
    label: "Who We Are",
    targetId: "feature",
    path: "/about",
    hidden: false,
    children: [
      { id: "ab-1", title: "About", path: "/about" },
      { id: "ab-2", title: "Leadership", path: "/leadership" },
      { id: "ab-3", title: "Vision & Mission", path: "/about#vision-mission" },
    ],
  },
  {
    key: "research-projects",
    label: "Research & Projects",
    targetId: "research-projects",
    path: "/research",
    hidden: false,
    children: [
      { id: "rp-1", title: "Projects", path: "/projects" },
      { id: "rp-2", title: "Research", path: "/research" },
      { id: "rp-3", title: "Publications", path: "/publications" },
      { id: "rp-4", title: "Whitepapers", path: "/whitepapers" },
    ],
  },
  {
    key: "academics",
    label: "Academics",
    targetId: "academics",
    path: "/academics",
    hidden: false,
    children: [
      { id: "ac-1", title: "Undergraduate Programmes", path: "/academics/undergraduate" },
      { id: "ac-2", title: "Postgraduate Programme", path: "/academics/postgraduate" },
      { id: "ac-3", title: "Amrita Online", path: "/academics/online-mca" },
      { id: "ac-4", title: "PhD Programme", path: "/academics/phd" },
      { id: "ac-5", title: "Placements", path: "/placements" },
    ],
  },
  {
    key: "faculty",
    label: "People",
    targetId: "faculty",
    path: "/people",
    hidden: false,
    children: [],
  },
  {
    key: "news-events",
    label: "News & Events",
    targetId: "news",
    path: "/news-events",
    hidden: false,
    children: [
      { id: "ne-1", title: "Latest News", path: "/news-events" },
      { id: "ne-2", title: "Events", path: "/news-events#events" },
    ],
  },
  {
    key: "contact",
    label: "Contact Us",
    targetId: "contact",
    path: "/contact",
    hidden: false,
    children: [],
  },
];

export const DEFAULT_COLLABORATORS = [
  {
    id: "col-1",
    name: "DST",
    fullName: "Department of Science & Technology, Government of India",
    logo: "/logos/dst.png",
    url: "https://dst.gov.in/",
  },
  {
    id: "col-2",
    name: "MeitY",
    fullName: "Ministry of Electronics and Information Technology",
    logo: "/logos/meity.svg",
    url: "https://www.meity.gov.in/",
  },
  {
    id: "col-3",
    name: "ISRO",
    fullName: "Indian Space Research Organisation",
    logo: "/logos/isro.svg",
    url: "https://www.isro.gov.in/",
  },
  {
    id: "col-4",
    name: "DRDO",
    fullName: "Defence Research and Development Organisation",
    logo: "/logos/drdo.png",
    url: "https://www.drdo.gov.in/",
  },
  {
    id: "col-5",
    name: "TIFAC",
    fullName: "Technology Information, Forecasting and Assessment Council",
    logo: "/logos/tifac.png",
    url: "https://dst.gov.in/autonomousstinstitutions/technology-information-forecasting-and-assessment-council-tifac",
  },
  {
    id: "col-6",
    name: "team bi0s",
    fullName: "team bi0s — Cybersecurity & CTF Research Team",
    logo: "/logos/team-bi0s.png",
    url: "https://bi0s.in/",
  },
  {
    id: "col-7",
    name: "amFOSS",
    fullName: "amFOSS — Amrita Free and Open Source Software Club",
    logo: "/logos/amfoss.png",
    url: "https://amfoss.in/",
  },
];

export const DEFAULT_HOME_CMS = {
  sectionOrder: [
    "hero",
    "collaborators",
    "research",
    "projects",
    "academics",
    "newsEvents",
  ],
  hiddenSections: [],
  hero: {
    line1: "Amrita Center for",
    line2Accent: "Cybersecurity",
    line3: "Systems and",
    line4: "Networks",
    statement:
      "Rigorous engineering, hands-on research and a campus that shapes character as much as careers.",
    image: "/hero-cyber-brain-3d.png",
  },
  collaboratorsHeading: "Our Collaborators",
  collaborators: DEFAULT_COLLABORATORS,
  researchSection: {
    headingPrefix: "Research",
    headingAccent: "Focus Areas",
    description:
      "Our areas of research focus across AI, cloud resilience, connected systems, cryptography, and security education.",
    ctaLabel: "Explore Research →",
    ctaPath: "/research",
  },
  projectsSection: {
    headingPrefix: "Research",
    headingAccent: "Projects",
    ctaLabel: "Explore research projects",
  },
  academicsSection: {
    headingPrefix: "Academic",
    headingAccent: "Programs",
    description:
      "Undergraduate, postgraduate, doctoral, and online programs in cybersecurity and related fields.",
    image: "/academic-programs.jpg",
    ctaLabel: "Explore Programs →",
    ctaPath: "/academics",
    links: [
      { id: "ap-1", label: "Undergraduate Programs (B.Tech.)", path: "/academics/undergraduate", icon: "cap" },
      { id: "ap-2", label: "Postgraduate Programs (M.Tech.)", path: "/academics/postgraduate", icon: "layers" },
      { id: "ap-3", label: "Doctoral Programs (Ph.D.)", path: "/academics/phd", icon: "flask" },
      { id: "ap-4", label: "Online Degree Programs (Online MCA)", path: "/academics/online-mca", icon: "laptop" },
    ],
  },
  newsSection: {
    headingPrefix: "Latest",
    headingAccent: "News & Events",
    ctaLabel: "View All →",
  },
};

export const DEFAULT_ABOUT_CMS = {
  bannerTitle: "About Us",
  overviewHeading: "Amrita Center for Cybersecurity Systems and Networks",
  overviewText:
    "Amrita Center for Cybersecurity Systems and Networks at Amrita Vishwa Vidyapeetham (Amritapuri Campus) leads interdisciplinary research and academic training to protect digital assets of public and national importance.",
  overviewImage: "/about-cyber-shield.jpg",
  mission: {
    title: "Our Mission",
    description:
      "Promoting partnership among industry, academia, and the government to foster innovative research and education in Cybersecurity, thus enhancing knowledge, building solutions, and mitigating risks to benefit society.",
    image: "/mission-3d.png",
  },
  vision: {
    title: "Our Vision",
    description:
      "By way of research and academics, develop an ecosystem to pursue interdisciplinary research to protect digital assets of public and national importance.",
    image: "/vision-3d.png",
    pillarsHeading: "Specifically:",
    pillars: [
      "Explore basic and applied research in Cybersecurity Systems & Networks.",
      "Provide education rich in theoretical and practical knowledge infused with ethical values.",
      "Develop solutions and techniques for critical challenges and implement them widely for the security of the public while preserving their interests.",
    ],
  },
};

export const DEFAULT_DIRECTOR_CMS = {
  sectionTitle: "Director",
  name: "Dr. Krishnashree Achuthan",
  role: "Director, Center for Cybersecurity Systems and Networks",
  affiliations: [
    "Dean of PG Programs, School of Engineering, Faculty of Engineering",
    "Director, Cyber Security, Amritapuri",
    "Director, TBI, Amritapuri",
  ],
  bio: "Prof. Krishnashree Achuthan leads the Amrita Center for Cybersecurity Systems and Networks and serves as Dean of Post Graduate Programs at Amrita Vishwa Vidyapeetham. A pioneering researcher and academic leader in cybersecurity, AI safety, and educational technology, she holds a Ph.D. from Clarkson University, USA, with over 32+ patents and 130+ peer-reviewed publications to her credit.",
  image: "/director-krishnashree.jpg",
  profileUrl: "https://www.amrita.edu/faculty/krishnashree/",
};

export const DEFAULT_FACULTY_MEMBERS = [
  // Associated Faculty Members
  {
    id: "afac-1",
    category: "Associated Faculty",
    name: "Dr. Maneesha Vinodini Ramesh",
    designation: "Pro Vice Chancellor | Dean, School for Sustainable Futures | Dean, International Programs | UNESCO Chair on Experiential Learning for Sustainable Innovation & Development | Director, Amrita Center for Wireless Networks & Applications",
    image: "https://webfiles.amrita.edu/2021/09/tQGvtHdW-Prof.-Maneesha-Vinodini-Ramesh.jpg",
    profileUrl: "https://www.amrita.edu/faculty/maneesha/",
  },
  {
    id: "afac-2",
    category: "Associated Faculty",
    name: "Dr. Raghu Raman",
    designation: "Dean, School of Business (Amritapuri, Amaravati & Kochi) | UNESCO Co-Chair Holder, Assistive Technologies in Education | Director, Center for Policy Research (Amrita CPR) | Director, Center for Advancing Rankings Excellence (Amrita CARE)",
    image: "https://webfiles.amrita.edu/2026/05/raghu-raman-dean-business.jpg",
    profileUrl: "https://www.amrita.edu/faculty/raghu/",
  },
  {
    id: "afac-3",
    category: "Associated Faculty",
    name: "Dr. Prema Nedungadi",
    designation: "Associate Dean, School of Computing, Amritapuri | Professor, School of Computing, Amritapuri | Director, AmritaCREATE | UNESCO Chairholder - Assistive Technologies in Education",
    image: "https://webfiles.amrita.edu/2024/10/prema-nedungadi.jpg",
    profileUrl: "https://www.amrita.edu/faculty/prema/",
  },
  {
    id: "afac-4",
    category: "Associated Faculty",
    name: "Dr. Shyam Diwakar",
    designation: "Professor and Director, Amrita Mind Brain Center, Amritapuri | Faculty Fellow, Amrita Center for International Programs | Professor, Department of Electronics and Communication, School of Engineering, Amritapuri",
    image: "https://webfiles.amrita.edu/2014/11/U4jttCoq-dr-shyam-diwakar-profile-image.jpg",
    profileUrl: "https://www.amrita.edu/faculty/shyam/",
  },
  {
    id: "afac-5",
    category: "Associated Faculty",
    name: "Dr. Saritha Appukuttan",
    designation: "Chairperson, Post Graduate Programs, School of Physical Sciences | Research Head, School of Physical Sciences, Amritapuri | Professor, Department of Chemistry, Amritapuri",
    image: "https://webfiles.amrita.edu/2025/03/dr-saritha-assoc-chem-amritapuri.jpg",
    profileUrl: "https://www.amrita.edu/faculty/sarithaa/",
  },
  {
    id: "afac-6",
    category: "Associated Faculty",
    name: "Dr. Suresh M.",
    designation: "Ph.D. Chair, Professor, School of Business, Coimbatore",
    image: "https://webfiles.amrita.edu/2014/02/DcHTRiib-suresh-m-coimbatore.jpg",
    profileUrl: "https://www.amrita.edu/faculty/m-suresh/",
  },
  // Faculty Members
  {
    id: "fac-1",
    category: "Faculty",
    name: "Dr. Vysakh K. K.",
    designation: "Assistant Professor & Team Lead",
    image: "https://webfiles.amrita.edu/2026/01/vysakh.jpg",
    profileUrl: "https://www.amrita.edu/faculty/vysakh-k/",
  },
  {
    id: "fac-2",
    category: "Faculty",
    name: "Dr. Sarath Chandran M. C.",
    designation: "Post Doctoral Fellow",
    image: "https://webfiles.amrita.edu/2026/01/sarath-chandran.png",
    profileUrl: "",
  },
  {
    id: "fac-3",
    category: "Faculty",
    name: "Dr. Sriram Sankaran",
    designation: "Associate Professor, Center for Cybersecurity Systems and Networks & School of Computing",
    image: "",
    profileUrl: "https://www.amrita.edu/faculty/srirams/",
  },
  {
    id: "fac-4",
    category: "Faculty",
    name: "Prof. (Dr.) Sivaramakrishnan R. Guruvayur",
    designation: "Lead, AI Safety Research Lab, Amrita Center for Cybersecurity Systems and Networks",
    image: "",
    profileUrl: "",
  },
  // International Collaborators
  {
    id: "intl-1",
    category: "International Collaborator",
    name: "Dr. Indrakshi Ray",
    designation: "Professor, Computer Science, Colorado State University, USA",
    image: "https://webfiles.amrita.edu/2026/02/indrakshi-ray-image.jpg",
    profileUrl: "https://www.cs.colostate.edu/~iray/",
  },
  {
    id: "intl-2",
    category: "International Collaborator",
    name: "Dr. Indrajit Ray",
    designation: "Professor, Computer Science, Colorado State University, USA",
    image: "https://webfiles.amrita.edu/2026/02/indrajit-ray-image.jpg",
    profileUrl: "https://www.cs.colostate.edu/~indrajit/",
  },
  {
    id: "intl-3",
    category: "International Collaborator",
    name: "Mrs. Alison Richards",
    designation: "Sr. Director, Intel Corporation",
    image: "https://webfiles.amrita.edu/2026/02/alison-r-image.jpg",
    profileUrl: "",
  },
  {
    id: "intl-4",
    category: "International Collaborator",
    name: "Dr. Robin Kowalski",
    designation: "Centennial Professor of Psychology, Clemson University, USA",
    image: "https://raiselabs.amrita.edu/uploads/getpicture-1793692145424-549220145.jpg",
    profileUrl: "",
  },
  {
    id: "intl-5",
    category: "International Collaborator",
    name: "Dr. Antonis Michalas",
    designation: "Professor, Cyber Security, Tampere University, Finland",
    image: "https://raiselabs.amrita.edu/uploads/images-1793692636573-891790181.jpg",
    profileUrl: "",
  },
  // PhD Scholars
  {
    id: "phd-1",
    category: "PhD Scholar",
    name: "Mrs. Pavithra S. P.",
    designation: "Research Area: Adversarial Machine Learning",
    image: "https://webfiles.amrita.edu/2026/01/pavitra.png",
    profileUrl: "",
  },
  {
    id: "phd-2",
    category: "PhD Scholar",
    name: "Mrs. Parvathy S. U.",
    designation: "Research Area: Life Cycle Sustainability Assessment",
    image: "https://webfiles.amrita.edu/2026/01/pavitraa.png",
    profileUrl: "",
  },
  {
    id: "phd-3",
    category: "PhD Scholar",
    name: "Mr. Brahmadath C. M.",
    designation: "Research Area: AI and Educational Psychology",
    image: "https://webfiles.amrita.edu/2026/01/brahmadath.png",
    profileUrl: "",
  },
  {
    id: "phd-4",
    category: "PhD Scholar",
    name: "Mrs. Sreelakshmi R. Syam",
    designation: "Research Area: Cyberforensics",
    image: "https://webfiles.amrita.edu/2026/02/sreelakshmi-raise-labs-image.jpg",
    profileUrl: "",
  },
  {
    id: "phd-5",
    category: "PhD Scholar",
    name: "Mrs. Saranya Chandran",
    designation: "Research Area: Malware Analysis",
    image: "https://webfiles.amrita.edu/2026/01/saranya.png",
    profileUrl: "",
  },
  {
    id: "phd-6",
    category: "PhD Scholar",
    name: "Mrs. Anusree K. S.",
    designation: "Research Area: Agentic AI",
    image: "https://raiselabs.amrita.edu/uploads/person-1793085376789-68949415.jpg",
    profileUrl: "",
  },
  {
    id: "phd-7",
    category: "PhD Scholar",
    name: "Mrs. Seethal B.",
    designation: "Research Area: Agentic AI",
    image: "https://raiselabs.amrita.edu/uploads/person-1793086038211-247332612.png",
    profileUrl: "",
  },
  {
    id: "phd-8",
    category: "PhD Scholar",
    name: "Ms. Aarathy K. Sudhakaran",
    designation: "Research Area: Policies and Procedures",
    image: "https://webfiles.amrita.edu/2014/04/Aarathy-K-Sudhakaran_asst-professor_commerce_amritauniversity_amritapuri.jpg",
    profileUrl: "",
  },
  {
    id: "phd-9",
    category: "PhD Scholar",
    name: "Mrs. Prathibha K. S.",
    designation: "Research Area: Post Quantum Cryptography",
    image: "https://raiselabs.amrita.edu/uploads/WhatsAppImage2026-11-12at52406-1794544054664-194153122.jpeg",
    profileUrl: "",
  },
  // Researchers & Data Analysts
  {
    id: "res-1",
    category: "Researcher",
    name: "Mr. Saneesh P. F.",
    designation: "Research Associate",
    image: "https://webfiles.amrita.edu/2026/01/saneesh-pf.png",
    profileUrl: "",
  },
  {
    id: "res-2",
    category: "Researcher",
    name: "Ms. Athulya K. N.",
    designation: "Research Assistant",
    image: "https://webfiles.amrita.edu/2026/01/athulya.png",
    profileUrl: "",
  },
  {
    id: "res-3",
    category: "Researcher",
    name: "Mr. Sugandh Khobragade",
    designation: "Data Analyst",
    image: "https://webfiles.amrita.edu/2026/01/sugandh.png",
    profileUrl: "",
  },
  {
    id: "res-4",
    category: "Researcher",
    name: "Ms. Ardhra G",
    designation: "Data Analyst",
    image: "https://webfiles.amrita.edu/2026/01/ardhra.png",
    profileUrl: "",
  },
  {
    id: "res-5",
    category: "Researcher",
    name: "Ms. Devalakshmi",
    designation: "Data Analyst",
    image: "https://webfiles.amrita.edu/2026/01/devalekshmi.png",
    profileUrl: "",
  },
];

export const DEFAULT_SITE_CMS = {
  navigation: DEFAULT_NAV_ITEMS,
  home: DEFAULT_HOME_CMS,
  about: DEFAULT_ABOUT_CMS,
  director: DEFAULT_DIRECTOR_CMS,
  facultyMembers: DEFAULT_FACULTY_MEMBERS,
  peopleProfiles: FACULTY_PROFILES,
  research: {
    categories: RESEARCH_CATEGORIES,
    areas: RESEARCH_AREAS,
  },
  projects: {
    categories: PROJECT_CATEGORIES,
    items: PROJECTS_DATA,
    whitePapers: WHITEPAPERS,
  },
  publications: {
    types: PUBLICATION_TYPES,
    years: PUBLICATION_YEARS,
    items: PUBLICATIONS_DATA,
  },
  newsEvents: {
    newsItems: DEFAULT_NEWS_ITEMS,
    eventItems: DEFAULT_EVENT_ITEMS,
  },
  contact: DEFAULT_CONTACT_CONTENT,
};

export function loadSiteCms() {
  try {
    const raw = localStorage.getItem(SITE_CMS_KEY);
    if (!raw) return DEFAULT_SITE_CMS;
    const saved = JSON.parse(raw);
    return {
      navigation: Array.isArray(saved.navigation) && saved.navigation.length
        ? saved.navigation.map((item) => {
            if (item.key === "faculty" && item.path === "/leadership") {
              return { ...item, path: "/people" };
            }
            if (
              item.key === "research-projects" &&
              Array.isArray(item.children) &&
              !item.children.some((c) => c.path === "/whitepapers")
            ) {
              const nextChildren = [...item.children];
              const pubIdx = nextChildren.findIndex((c) => c.path === "/publications");
              const wpChild = { id: "rp-4", title: "Whitepapers", path: "/whitepapers" };
              if (pubIdx >= 0) nextChildren.splice(pubIdx + 1, 0, wpChild);
              else nextChildren.push(wpChild);
              return { ...item, children: nextChildren };
            }
            return item;
          })
        : DEFAULT_NAV_ITEMS,
      home: {
        ...DEFAULT_HOME_CMS,
        ...(saved.home || {}),
        sectionOrder:
          Array.isArray(saved.home?.sectionOrder) && saved.home.sectionOrder.length
            ? saved.home.sectionOrder
            : DEFAULT_HOME_CMS.sectionOrder,
        hiddenSections: Array.isArray(saved.home?.hiddenSections)
          ? saved.home.hiddenSections
          : [],
        hero: { ...DEFAULT_HOME_CMS.hero, ...(saved.home?.hero || {}) },
        collaborators:
          Array.isArray(saved.home?.collaborators)
            ? saved.home.collaborators
            : DEFAULT_COLLABORATORS,
        researchSection: {
          ...DEFAULT_HOME_CMS.researchSection,
          ...(saved.home?.researchSection || {}),
        },
        projectsSection: {
          ...DEFAULT_HOME_CMS.projectsSection,
          ...(saved.home?.projectsSection || {}),
        },
        academicsSection: {
          ...DEFAULT_HOME_CMS.academicsSection,
          ...(saved.home?.academicsSection || {}),
          links: Array.isArray(saved.home?.academicsSection?.links)
            ? saved.home.academicsSection.links
            : DEFAULT_HOME_CMS.academicsSection.links,
        },
        newsSection: {
          ...DEFAULT_HOME_CMS.newsSection,
          ...(saved.home?.newsSection || {}),
        },
      },
      about: {
        ...DEFAULT_ABOUT_CMS,
        ...(saved.about || {}),
        mission: { ...DEFAULT_ABOUT_CMS.mission, ...(saved.about?.mission || {}) },
        vision: {
          ...DEFAULT_ABOUT_CMS.vision,
          ...(saved.about?.vision || {}),
          pillars: Array.isArray(saved.about?.vision?.pillars)
            ? saved.about.vision.pillars
            : DEFAULT_ABOUT_CMS.vision.pillars,
        },
      },
      director: {
        ...DEFAULT_DIRECTOR_CMS,
        ...(saved.director || {}),
        affiliations:
          Array.isArray(saved.director?.affiliations) &&
          !saved.director.affiliations.includes(
            "Dean of Post Graduate Programs, Amrita Vishwa Vidyapeetham"
          )
            ? saved.director.affiliations
            : DEFAULT_DIRECTOR_CMS.affiliations,
      },
      facultyMembers:
        Array.isArray(saved.facultyMembers) && saved.facultyMembers.length >= 20
          ? saved.facultyMembers
          : DEFAULT_FACULTY_MEMBERS,
      peopleProfiles:
        Array.isArray(saved.peopleProfiles) && saved.peopleProfiles.length > 0
          ? saved.peopleProfiles.map((p) => {
              const def = FACULTY_PROFILES.find((d) => d.id === p.id);
              if (!def) return p;
              if (p.id === "fac-sreenadh" && (!p.image || !p.bio?.length)) {
                return def;
              }
              if (
                p.id === "fac-anusree" &&
                p.bio?.[0]?.startsWith("Anusree K. S. currently serves")
              ) {
                return { ...def, image: p.image || def.image };
              }
              return p;
            })
          : FACULTY_PROFILES,
      research: {
        categories:
          Array.isArray(saved.research?.categories) && saved.research.categories.length
            ? saved.research.categories
            : RESEARCH_CATEGORIES,
        areas: Array.isArray(saved.research?.areas)
          ? saved.research.areas
          : RESEARCH_AREAS,
      },
      projects: {
        categories:
          Array.isArray(saved.projects?.categories) && saved.projects.categories.length
            ? saved.projects.categories
            : PROJECT_CATEGORIES,
        items: Array.isArray(saved.projects?.items)
          ? saved.projects.items
          : PROJECTS_DATA,
        whitePapers:
          Array.isArray(saved.projects?.whitePapers) &&
          saved.projects.whitePapers.some((w) => w.pdfUrl)
            ? saved.projects.whitePapers
            : WHITEPAPERS,
      },
      publications: {
        types: PUBLICATION_TYPES,
        years: PUBLICATION_YEARS,
        items: Array.isArray(saved.publications?.items)
          ? saved.publications.items
          : PUBLICATIONS_DATA,
      },
      newsEvents: {
        newsItems: Array.isArray(saved.newsEvents?.newsItems)
          ? saved.newsEvents.newsItems
          : DEFAULT_NEWS_ITEMS,
        eventItems: Array.isArray(saved.newsEvents?.eventItems)
          ? saved.newsEvents.eventItems
          : DEFAULT_EVENT_ITEMS,
      },
      contact: {
        ...DEFAULT_CONTACT_CONTENT,
        ...(saved.contact || {}),
      },
    };
  } catch {
    return DEFAULT_SITE_CMS;
  }
}

export function saveSiteCms(nextData) {
  try {
    localStorage.setItem(SITE_CMS_KEY, JSON.stringify(nextData));
  } catch (err) {
    console.error("Failed to save site CMS to localStorage:", err);
    return false;
  }
  // Keep adminSiteData in sync for NewsEvents & Contact legacy listeners
  try {
    const legacy = JSON.parse(localStorage.getItem("adminSiteData") || "{}");
    legacy.newsEventsPage = {
      ...(legacy.newsEventsPage || {}),
      newsItems: nextData.newsEvents?.newsItems || DEFAULT_NEWS_ITEMS,
      eventItems: nextData.newsEvents?.eventItems || DEFAULT_EVENT_ITEMS,
    };
    legacy.contactContent = nextData.contact || DEFAULT_CONTACT_CONTENT;
    localStorage.setItem("adminSiteData", JSON.stringify(legacy));
    window.dispatchEvent(new Event("adminSiteDataUpdated"));
  } catch {}
  window.dispatchEvent(new Event(SITE_CMS_EVENT));
  return true;
}

export function useSiteCms() {
  const [cms, setCms] = useState(loadSiteCms);
  useEffect(() => {
    const sync = () => setCms(loadSiteCms());
    const onVis = () => {
      if (document.visibilityState === "visible") sync();
    };
    window.addEventListener(SITE_CMS_EVENT, sync);
    window.addEventListener("storage", sync);
    window.addEventListener("focus", sync);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener(SITE_CMS_EVENT, sync);
      window.removeEventListener("storage", sync);
      window.removeEventListener("focus", sync);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  return cms;
}

