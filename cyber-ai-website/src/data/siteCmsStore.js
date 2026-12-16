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
    "Dean of Post Graduate Programs, Amrita Vishwa Vidyapeetham",
    "Director, RAISE Labs & Amrita Technology Business Incubator (Amrita TBI)",
    "Associate Director, Indo–U.S. and International Initiatives",
  ],
  bio: "Prof. Krishnashree Achuthan leads the Amrita Center for Cybersecurity Systems and Networks and serves as Dean of Post Graduate Programs at Amrita Vishwa Vidyapeetham. A pioneering researcher and academic leader in cybersecurity, AI safety, and educational technology, she holds a Ph.D. from Clarkson University, USA, with over 32+ patents and 130+ peer-reviewed publications to her credit.",
  image: "/director-krishnashree.jpg",
  profileUrl: "https://www.amrita.edu/faculty/krishnashree/",
};

export const DEFAULT_SITE_CMS = {
  navigation: DEFAULT_NAV_ITEMS,
  home: DEFAULT_HOME_CMS,
  about: DEFAULT_ABOUT_CMS,
  director: DEFAULT_DIRECTOR_CMS,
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
        affiliations: Array.isArray(saved.director?.affiliations)
          ? saved.director.affiliations
          : DEFAULT_DIRECTOR_CMS.affiliations,
      },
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
  localStorage.setItem(SITE_CMS_KEY, JSON.stringify(nextData));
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
}

export function useSiteCms() {
  const [cms, setCms] = useState(loadSiteCms);
  useEffect(() => {
    const sync = () => setCms(loadSiteCms());
    window.addEventListener(SITE_CMS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SITE_CMS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return cms;
}

