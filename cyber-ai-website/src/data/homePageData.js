import { useState, useEffect } from "react";

export const DEFAULT_HOME_PAGE = {
  visibility: {
    hero: true,
    features: true,
    academics: true,
    research: true,
    inside: true,
  },
  hero: {
    eyebrow: "RESEARCH · SYSTEMS · SECURITY",
    title: "Cybersecurity research for a safer digital future.",
    description:
      "Research, trusted technology and academic pathways dedicated to protecting digital assets of public and national importance.",
    image: "/cybersecurity-lab.jpg",
  },
  featureRows: [
    {
      id: "hf-1",
      eyebrow: "Welcome & Introduction",
      title: "Amrita Center for Cybersecurity Systems and Networks",
      text: "The Amrita Center for Cybersecurity Systems and Networks promotes partnerships between industry, academia, and the government to foster innovative research and education in cybersecurity, thus enhancing knowledge, deriving solutions, benefiting society, and mitigating risks. The Center is supported by the Government of India through many of its Departments and Mission REACH programs. As a designated Center of Relevance and Excellence (CORE) for cybersecurity in India, the Center fosters a core group of experts who disseminate knowledge across the ever-expanding frontiers of cybersecurity and AI.",
      image: "/hero-students.jpg",
      reverse: false,
      linkLabel: "",
      linkUrl: "",
      hidden: false,
    },
  ],
  academicsHeading: "Academic Pathways",
  academicsOverview: [
    {
      id: "ha-1",
      label: "Undergraduate Programme",
      desc: "A four-year B.Tech. in Computer Science and Engineering (Cyber Security) blending strong computing fundamentals with 24/7 hands-on security labs, team bi0s, amFOSS, and global dual-degree pathways.",
      image: "/ug-program.jpg",
      linkLabel: "Explore Undergraduate →",
      path: "/academics",
      hidden: false,
    },
    {
      id: "ha-2",
      label: "Post Graduate Programme",
      desc: "A two-year M.Tech. in Cyber Security Systems & Networks and M.C.A. in Cyber Security focused on systems security, cloud defense, cryptography, sponsored R&D labs, and international dual degrees.",
      image: "/cybersecurity-lab.jpg",
      linkLabel: "Explore Postgraduate →",
      path: "/academics/postgraduate",
      hidden: false,
    },
    {
      id: "ha-3",
      label: "Online MCA Cybersecurity",
      desc: "The Center offers the globally recognized, UGC-entitled Online MCA Cybersecurity program through Amrita Online, attracting students and working professionals from around the world.",
      image: "/campus-life.jpg",
      linkLabel: "Explore Online MCA →",
      path: "/academics/online-mca",
      hidden: false,
    },
    {
      id: "ha-4",
      label: "Doctoral Programme (Ph.D.)",
      desc: "A research-intensive Ph.D. advancing Agentic AI Systems, Sovereign AI Infrastructure, Cloud Trust Modeling, Cryptography, and Critical Infrastructure Protection with global co-advising.",
      image: "/sample_top.jpg",
      linkLabel: "Explore Ph.D. →",
      path: "/academics/phd",
      hidden: false,
    },
  ],
  researchHeading: "Research at the Frontier",
  researchAreas: [
    { id: "hr-1", name: "Agentic AI Systems", hidden: false },
    { id: "hr-2", name: "Physical AI and Intelligent Autonomous Systems", hidden: false },
    { id: "hr-3", name: "AI Sovereignty and Trusted AI Infrastructure", hidden: false },
    { id: "hr-4", name: "Cloud Computing & Hypervisor Security", hidden: false },
    { id: "hr-5", name: "Internet of Things (IoT) Security", hidden: false },
    { id: "hr-6", name: "Cryptography", hidden: false },
    { id: "hr-7", name: "Healthcare Security", hidden: false },
    { id: "hr-8", name: "Big Data Analytics", hidden: false },
    { id: "hr-9", name: "Automotive Security", hidden: false },
    { id: "hr-10", name: "Security Data Visualization", hidden: false },
    { id: "hr-11", name: "Security Education", hidden: false },
  ],
  insideHeading: "Research in the Wider World",
  insideCards: [
    {
      id: "hi-1",
      title: "Partners",
      desc: "Strategic research partnerships with premier global universities and Indian government organizations such as the Indian Space Research Organisation (ISRO) and the Department of Science and Technology (DST).",
      linkLabel: "Learn More →",
      link: "/placements",
      hidden: false,
    },
    {
      id: "hi-2",
      title: "Placements",
      desc: "Consistent high-quality placements managed by the Directorate of Corporate & Industry Relations (CIR) across top multinational technology and cybersecurity firms.",
      linkLabel: "Learn More →",
      link: "/placements",
      hidden: false,
    },
    {
      id: "hi-3",
      title: "Publications",
      desc: "Extensive research contributions published in internationally renowned journals and conferences.",
      linkLabel: "Learn More →",
      link: "/projects",
      hidden: false,
    },
  ],
  customSections: [],
};

export function normalizeHomePage(raw, legacySaved = null) {
  const base = DEFAULT_HOME_PAGE;
  if (!raw || typeof raw !== "object") {
    const legacyHero = legacySaved?.heroContent;
    const isOldTemplate =
      legacyHero?.title === "Research That Moves the World Forward" ||
      legacyHero?.title === "Amrita Centre for Cybersecurity Systems and Networks";
    return {
      ...base,
      hero:
        legacyHero && !isOldTemplate
          ? { ...base.hero, ...legacyHero }
          : base.hero,
      visibility: {
        ...base.visibility,
        ...(legacySaved?.homeSectionVisibility || {}),
      },
      customSections: Array.isArray(legacySaved?.homeCustomSections)
        ? legacySaved.homeCustomSections
        : [],
    };
  }

  const isOldTemplate =
    raw.hero?.title === "Research That Moves the World Forward" ||
    raw.hero?.title === "Amrita Centre for Cybersecurity Systems and Networks";
  return {
    ...base,
    ...raw,
    visibility: { ...base.visibility, ...(raw.visibility || {}) },
    hero: isOldTemplate ? base.hero : { ...base.hero, ...(raw.hero || {}) },
    featureRows: Array.isArray(raw.featureRows)
      ? raw.featureRows
          .filter((row) => row.id !== "hf-2")
          .map((row) =>
            row.id === "hf-1" && row.image === "/cybersecurity-lab.jpg"
              ? { ...row, image: "/hero-students.jpg" }
              : row
          )
      : base.featureRows,
    academicsOverview: Array.isArray(raw.academicsOverview)
      ? raw.academicsOverview.map((item, idx) => {
          const fallback =
            base.academicsOverview.find((b) => b.path === item.path) ||
            base.academicsOverview[idx % base.academicsOverview.length];
          return {
            ...fallback,
            ...item,
            desc: item.desc || fallback?.desc || "",
            image: item.image || fallback?.image || "/campus-life.jpg",
            linkLabel: item.linkLabel || fallback?.linkLabel || "Explore Programme →",
          };
        })
      : base.academicsOverview,
    researchAreas: Array.isArray(raw.researchAreas)
      ? raw.researchAreas
      : base.researchAreas,
    insideCards: Array.isArray(raw.insideCards) ? raw.insideCards : base.insideCards,
    customSections: Array.isArray(raw.customSections) ? raw.customSections : [],
  };
}

export function loadHomePage() {
  try {
    const saved = JSON.parse(localStorage.getItem("adminSiteData") || "null");
    return normalizeHomePage(saved?.homePage, saved);
  } catch {
    return DEFAULT_HOME_PAGE;
  }
}

export function useHomePageData() {
  const [homePage, setHomePage] = useState(loadHomePage);

  useEffect(() => {
    const sync = () => setHomePage(loadHomePage());
    window.addEventListener("adminSiteDataUpdated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("adminSiteDataUpdated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return homePage;
}

