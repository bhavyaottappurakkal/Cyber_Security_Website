import { useState, useEffect } from "react";

export const DEFAULT_CONTACT_CONTENT = {
  hiddenSections: {
    hero: false,
    contactMain: false,
    quickContacts: false,
  },
  heroLabel: "Contact Us",
  heroTitle: "Get in Touch",
  heroSubtitle:
    "Reach out for research collaboration, admissions inquiries, industry partnerships, or any other queries.",
  sectionTitle: "Contact Information",
  sectionIntro:
    "We're always open to new collaborations and conversations. Reach out to us through any of the channels below.",
  addressLines: [
    "Amrita Center for Cybersecurity Systems & Networks",
    "Amrita Vishwa Vidyapeetham, Amritapuri Campus",
    "Clappanna P.O., Kollam, Kerala – 690525, India",
  ],
  phoneNumbers: [
    "+91 (0) 476 2804517",
    "+91 (0) 476 2804531",
    "+91 (0) 476 2804518",
    "+91 (0) 476 2804525",
  ],
  emails: ["cyber@am.amrita.edu"],
  websites: [
    { id: 1, label: "cyber-ai.amrita.edu", url: "https://cyber-ai.amrita.edu" },
    { id: 2, label: "www.amrita.edu", url: "https://www.amrita.edu" },
  ],
  mapTitle: "Amrita Center for Cyber Security Systems and Networks",
  mapSubtitle: "Amritapuri Campus, Clappanna P.O., Kollam, Kerala – 690525",
  mapUrl:
    "https://www.google.com/maps/place/Amrita+Center+for+Cyber+Security+Systems+and+Networks/@9.09299,76.489702,17z/data=!4m14!1m7!3m6!1s0x3b0602dd202d0a8d:0x75dd95e30527d71e!2sAmrita+Center+for+Cyber+Security+Systems+and+Networks!8m2!3d9.09299!4d76.489702!16s%2Fg%2F1wn_4jrd!3m5!1s0x3b0602dd202d0a8d:0x75dd95e30527d71e!8m2!3d9.09299!4d76.489702!16s%2Fg%2F1wn_4jrd?entry=ttu",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=9.09299,76.489702(Amrita%20Center%20for%20Cyber%20Security%20Systems%20and%20Networks)&z=17&output=embed",
  formHeading: "Send Us a Message",
  formIntro:
    "Fill out the form below and our team will get back to you within 2–3 business days.",
  quickContacts: [
    {
      id: 1,
      title: "Admissions",
      email: "cyber@am.amrita.edu",
      desc: "B.Tech., M.Tech., MCA, Ph.D. program admissions",
      icon: "🎓",
    },
    {
      id: 2,
      title: "Research Collaboration",
      email: "cyber@am.amrita.edu",
      desc: "Academic and industry research partnerships",
      icon: "🔬",
    },
    {
      id: 3,
      title: "Industry Relations",
      email: "cyber@am.amrita.edu",
      desc: "Placement, internship, and industry engagement",
      icon: "🏭",
    },
    {
      id: 4,
      title: "General Inquiries",
      email: "cyber@am.amrita.edu",
      desc: "General questions about the Center",
      icon: "💬",
    },
  ],
};

export function normalizeContactContent(raw) {
  if (!raw || typeof raw !== "object") return DEFAULT_CONTACT_CONTENT;
  const isOldMap =
    raw.mapUrl ===
    "https://maps.google.com/?q=Amrita+Vishwa+Vidyapeetham+Amritapuri+Campus+Kerala";
  return {
    ...DEFAULT_CONTACT_CONTENT,
    ...raw,
    mapTitle: isOldMap ? DEFAULT_CONTACT_CONTENT.mapTitle : raw.mapTitle ?? DEFAULT_CONTACT_CONTENT.mapTitle,
    mapUrl: isOldMap ? DEFAULT_CONTACT_CONTENT.mapUrl : raw.mapUrl ?? DEFAULT_CONTACT_CONTENT.mapUrl,
    mapEmbedUrl: raw.mapEmbedUrl || DEFAULT_CONTACT_CONTENT.mapEmbedUrl,
    hiddenSections: {
      ...DEFAULT_CONTACT_CONTENT.hiddenSections,
      ...(raw.hiddenSections || {}),
    },
    addressLines: Array.isArray(raw.addressLines)
      ? raw.addressLines
      : DEFAULT_CONTACT_CONTENT.addressLines,
    phoneNumbers: Array.isArray(raw.phoneNumbers)
      ? raw.phoneNumbers
      : DEFAULT_CONTACT_CONTENT.phoneNumbers,
    emails: Array.isArray(raw.emails)
      ? raw.emails
      : DEFAULT_CONTACT_CONTENT.emails,
    websites: Array.isArray(raw.websites)
      ? raw.websites
      : DEFAULT_CONTACT_CONTENT.websites,
    quickContacts: Array.isArray(raw.quickContacts)
      ? raw.quickContacts
      : DEFAULT_CONTACT_CONTENT.quickContacts,
  };
}

export function loadContactContent() {
  try {
    const saved = JSON.parse(localStorage.getItem("adminSiteData") || "null");
    return normalizeContactContent(saved?.contactContent);
  } catch {
    return DEFAULT_CONTACT_CONTENT;
  }
}

export function useContactContent() {
  const [contact, setContact] = useState(() => loadContactContent());

  useEffect(() => {
    const sync = () => setContact(loadContactContent());
    window.addEventListener("adminSiteDataUpdated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("adminSiteDataUpdated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return contact;
}

