import ProgramPageRenderer from "../components/ProgramPageRenderer";

export const DEFAULT_ABOUT_CONTENT = {
  hero: {
    title: "About Us",
  },
  overview: {
    paragraphs: [
      "Amrita Center for Cybersecurity Systems and Networks at Amrita Vishwa Vidyapeetham (Amritapuri Campus) leads interdisciplinary research and academic training to protect digital assets of public and national importance.",
    ],
  },
};

export default function About() {
  return <ProgramPageRenderer programKey="about" />;
}
