import { useEffect, useState } from "react";
import "./Research.css";

const researchAreas = [
  {
    id: 1,
    category: "AI & Autonomous Systems",
    image: "/sample_top.jpg",
    title: "Agentic AI & Autonomous Cyber Defense",
    shortDesc:
      "Intelligent agents for autonomous threat detection, vulnerability assessment, incident response, and adaptive cyber defense.",
    fullDesc:
      "Agentic AI systems possess the ability to perceive, reason, plan, and act autonomously in dynamic environments. Research at the Center focuses on developing intelligent agents capable of supporting cybersecurity operations through autonomous threat detection, vulnerability assessment, incident response, and adaptive defense mechanisms. The research also investigates multi-agent collaboration, trustworthy decision-making, explainable AI, and secure human-AI teaming for next-generation cyber defense systems.",
    keyAreas: [
      "Autonomous cyber defense agents",
      "Multi-agent collaboration and coordination",
      "AI-driven threat intelligence and threat hunting",
      "Explainable and trustworthy AI systems",
      "Human-AI collaborative security operations",
      "Adversarial robustness and secure AI deployment",
    ],
  },
  {
    id: 2,
    category: "AI & Autonomous Systems",
    image: "/cybersecurity-lab.jpg",
    title: "Physical AI and Embodied Intelligence",
    shortDesc:
      "Autonomous decision-making in robots, drones, autonomous vehicles, industrial systems, and smart environments.",
    fullDesc:
      "Physical AI combines artificial intelligence with intelligent machines that can perceive, understand, and interact with the physical world. Research focuses on enabling autonomous decision-making in robots, drones, autonomous vehicles, industrial systems, and smart environments through advanced perception, reasoning, and learning capabilities. Particular emphasis is placed on safety, resilience, real-time intelligence, and secure operation in complex real-world environments.",
    keyAreas: [
      "Embodied intelligence and autonomous systems",
      "AI-enabled robotics and intelligent machines",
      "Autonomous aerial and ground platforms",
      "Edge AI for real-time physical systems",
      "Human-machine interaction and collaboration",
      "Safety, resilience, and trustworthy autonomy",
    ],
  },
  {
    id: 3,
    category: "AI & Autonomous Systems",
    image: "/sample_hero_img.jpg",
    title: "AI Sovereignty and Trusted AI Infrastructure",
    shortDesc:
      "Sovereign AI platforms, federated learning, privacy-preserving architectures, and governance frameworks.",
    fullDesc:
      "AI Sovereignty focuses on enabling organizations and nations to develop, deploy, and govern artificial intelligence systems while maintaining control over data, models, computational resources, and digital infrastructure. Research explores secure and privacy-preserving AI architectures, sovereign foundation models, federated learning frameworks, trusted AI ecosystems, and governance mechanisms that promote transparency, accountability, and technological self-reliance.",
    keyAreas: [
      "Sovereign AI platforms and infrastructure",
      "Privacy-preserving and confidential AI",
      "Federated and distributed machine learning",
      "Indigenous foundation models and language technologies",
      "AI governance, ethics, and regulatory compliance",
      "Trusted and resilient AI ecosystems",
    ],
  },
  {
    id: 4,
    category: "Cloud & Infrastructure",
    image: "/cybersecurity-lab.jpg",
    title: "Cloud-Based Soft Sensors & Hypervisor Re-Architecture",
    shortDesc:
      "Security Enabled Data Object (SEDO) hypervisor layer protecting cloud tenants from malicious insider threats.",
    fullDesc:
      'Cloud platforms currently available help providers control and manage customer virtual machines (VMs) through custom-built or existing solutions. To ensure that sensitive data hosted on the provider\'s infrastructure is secure against spurious internal actions (Malicious Insider Threat), we have introduced a new Security Enabled Data Object (SEDO) layer built within the hypervisor kernel. This SEDO component ensures that control over valuable assets hosted on the provider\'s infrastructure is passed back to their rightful owners, resolving the concern of "Lack of Asset Control for the Cloud Tenant."',
    keyAreas: [
      "Security Enabled Data Object (SEDO) layer",
      "Hypervisor kernel security extensions",
      "Insider threat detection and prevention",
      "Cloud tenant asset control",
      "Virtual machine security monitoring",
      "Rogue provider detection mechanisms",
    ],
  },
  {
    id: 5,
    category: "Cloud & Infrastructure",
    image: "/ug-program.jpg",
    title: "Scalable, Secure, and Resilient Cloud Platforms",
    shortDesc:
      "User-centric cloud architecture offering centralized control, continuous monitoring, and hypervisor reliability.",
    fullDesc:
      "Cloud scalability, elasticity, and security are critical features for cloud adoption. The objective of this research is the development of a user-centric cloud that provides greater control and visibility for continuous monitoring to the cloud user. Key challenges researched include stability, reliability, and encapsulation of typical complexities associated with hypervisors in the Amrita Cloud platform.",
    keyAreas: [
      "Scalable cloud infrastructure design",
      "User-centric monitoring and visibility",
      "Hypervisor complexity encapsulation",
      "High availability and reliability",
      "Cloud platform security controls",
      "Centralized control and management systems",
    ],
  },
  {
    id: 6,
    category: "Cloud & Infrastructure",
    image: "/sample_headline.jpg",
    title: "Formal Models for Trust in Cloud Computing",
    shortDesc:
      "Logical and quantitative trust models helping cloud consumers evaluate and assure provider trustworthiness.",
    fullDesc:
      "In a cloud computing environment, a trust model helps identify trustworthy providers for cloud hosting, assisting cloud consumers in computing the degree of trust they can place in a cloud provider. Addressing security and privacy issues in cloud computing alleviates tenant concerns and adds value to computing advancements.",
    keyAreas: [
      "Logical approach: semantic structure of trust",
      "Quantitative approach: uncertainty and trust dynamics",
      "Trust qualification and computation models",
      "Trust algorithms for cloud environments",
      "Privacy-aware provider evaluation",
      "Cloud consumer trust frameworks",
    ],
  },
  {
    id: 7,
    category: "IoT & Cyber-Physical",
    image: "/hero-students.jpg",
    title: "Internet of Things (IoT) and Security",
    shortDesc:
      "Unique device identification, secure registration, and concurrent event processing for heterogeneous IoT networks.",
    fullDesc:
      "The Internet has evolved from a network of computer clusters to one that encompasses heterogeneous devices capable of generating and consuming data, referred to as the Internet of Things (IoT). From its initial concept supporting RFID devices, IoT has broadened its scope to include road traffic monitoring devices, building surveillance cameras, home utility-metering devices, and personal medical devices.",
    keyAreas: [
      "Unique device naming and identification",
      "Secure device registration and recognition",
      "Programming languages for concurrent IoT events",
      "IoT middleware security",
      "Lightweight cryptographic protocols",
      "IoT network intrusion detection",
    ],
  },
  {
    id: 8,
    category: "Cryptography & Data",
    image: "/sample_top.jpg",
    title: "Cryptography & Boolean Functions",
    shortDesc:
      "Boolean function classification, higher-order nonlinearities, stream ciphers, and Reed-Muller code list decoding.",
    fullDesc:
      "Boolean functions play a crucial role in numerous cryptographic algorithms (for example, in stream ciphers), making the study of their properties vital. Our research focuses on designing algorithms for the classification of Boolean functions, particularly computing the higher-order non-linearities of Boolean functions. Investigations into list decoding algorithms for Reed-Muller codes and their applications to cryptanalysis are actively pursued.",
    keyAreas: [
      "Boolean function classification algorithms",
      "Higher-order non-linearity computation",
      "Stream cipher security analysis",
      "Reed-Muller code list decoding",
      "Cryptanalysis techniques",
      "Post-quantum cryptographic research",
    ],
  },
  {
    id: 9,
    category: "IoT & Cyber-Physical",
    image: "/campus-life.jpg",
    title: "Healthcare Security",
    shortDesc:
      "Securing connected medical ecosystems, wearable sensors, implantable devices (IMDs), and remote healthcare data.",
    fullDesc:
      "With increasing concerns over the exploitation of security vulnerabilities in medical devices — which potentially risks human lives — the need for secure, smart, and low-cost medical devices and ecosystems has grown. This is driven by an aging population with chronic illnesses, rising healthcare costs, and mandated regulatory compliance.",
    keyAreas: [
      "Secure remote healthcare using mobile and cloud technologies",
      "Security of connected medical devices and systems",
      "Wearable and Implantable Medical Devices (IMD) security",
      "Privacy and security of healthcare data",
    ],
  },
  {
    id: 10,
    category: "Cryptography & Data",
    image: "/cybersecurity-lab.jpg",
    title: "Big Data Analytics Platform",
    shortDesc:
      "Auto-scalable distributed parallel databases and ML data-mining engines for real-time streaming IoT intelligence.",
    fullDesc:
      "IoT systems generate massive amounts of streaming data, demanding a Big Data platform to store and methodically analyze data for real-time reporting and instantaneous decision-supportive intelligence. Security challenges in this open platform are elevated because the environment provides a shared file system among all platform users.",
    keyAreas: [
      "Distributed parallel databases (auto-scalable, highly available)",
      "Predictive data analysis and auto-alert monitoring",
      "Multi-source data adaptors for diverse IoT devices",
      "Incremental and rule-based data mining engines",
      "Customizable ML mining rule maps",
      "Parallel algorithms on Hadoop and Spark clusters",
    ],
  },
  {
    id: 11,
    category: "IoT & Cyber-Physical",
    image: "/sample_hero_img.jpg",
    title: "Automotive Security",
    shortDesc:
      "Secure automotive infotainment platforms isolating internal/external networks for safe inter-vehicular exchange.",
    fullDesc:
      "The objective of this research is to build a new Automotive Infotainment Platform that facilitates and secures reliable inter-vehicular data exchange. This platform includes the capability of segregating internal and external networks using a built-in security layer. The system also assists in reducing traffic congestion on Indian roads by sensing possible traffic build-ups in advance and advising drivers to take alternative routes, supported by low-cost roadside traffic monitoring systems.",
    keyAreas: [
      "Secure automotive infotainment systems",
      "Inter-vehicular communication security",
      "Internal/external network segregation",
      "Traffic monitoring and congestion reduction",
      "V2X (Vehicle-to-Everything) security protocols",
      "Automotive CAN bus security",
    ],
  },
  {
    id: 12,
    category: "Cryptography & Data",
    image: "/ug-program.jpg",
    title: "Security Data Visualization & Cyber-Physical Embedded Systems",
    shortDesc:
      "Transforming telemetry into real-time visual intelligence while securing embedded cyber-physical infrastructure.",
    fullDesc:
      "Research in security data visualization and cyber-physical embedded systems focuses on transforming high-volume telemetry into actionable security intelligence while protecting industrial control, embedded, and critical cyber-physical infrastructures against emerging threats.",
    keyAreas: [
      "Security data visualization tools",
      "Cyber-physical system threat modeling",
      "Embedded systems security",
      "Real-time security dashboards",
      "Anomaly detection visualization",
    ],
  },
  {
    id: 13,
    category: "AI & Autonomous Systems",
    image: "/hero-students.jpg",
    title: "Security Education",
    shortDesc:
      "Hands-on cybersecurity education through InCTF, ShaktiCon, specialized curricula, and practical security testbeds.",
    fullDesc:
      "Advancing hands-on cybersecurity education through Capture The Flag (CTF) competitions such as InCTF, women-in-cybersecurity initiatives like ShaktiCon, specialized curricula, and practical laboratory testbeds that train the next generation of security professionals.",
    keyAreas: [
      "Capture The Flag (CTF) competitions (InCTF)",
      "Cybersecurity curricula development",
      "Hands-on lab and simulation environments",
      "Security awareness programs",
      "Women in cybersecurity (ShaktiCon)",
    ],
  },
];

const CATEGORIES = [
  "All",
  "AI & Autonomous Systems",
  "Cloud & Infrastructure",
  "IoT & Cyber-Physical",
  "Cryptography & Data",
];

export default function Research() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedArea, setSelectedArea] = useState(null);

  const visibleAreas =
    activeCategory === "All"
      ? researchAreas
      : researchAreas.filter((area) => area.category === activeCategory);

  useEffect(() => {
    if (!selectedArea) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedArea(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedArea]);

  return (
    <div className="research-page">
      <section className="page-hero">
        <div className="container page-hero-content">
          <span className="page-hero-label">Research Verticals</span>
          <h1>Interdisciplinary Cybersecurity &amp; AI Research</h1>
          <p>
            Exploring 13 active research domains across Agentic AI, Physical AI,
            AI Sovereignty, Cloud &amp; Hypervisor Security, IoT, Cryptography,
            Healthcare, Big Data, and Automotive Security.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="research-top-bar">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-label">Research Focus Areas</span>
              <h2 className="section-title">Our Areas of Research</h2>
            </div>

            <div className="research-filters" role="tablist" aria-label="Filter research domains">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`research-filter-pill ${
                    activeCategory === category ? "is-active" : ""
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="research-cards-grid">
            {visibleAreas.map((area) => (
              <article
                key={area.id}
                className="research-domain-card"
                onClick={() => setSelectedArea(area)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedArea(area);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Explore ${area.title}`}
              >
                <div className="rdc-media">
                  <img src={area.image} alt={area.title} loading="lazy" />
                  <span className="rdc-badge">{area.category}</span>
                </div>

                <div className="rdc-body">
                  <h3 className="rdc-title">{area.title}</h3>
                  <p className="rdc-desc">{area.shortDesc}</p>

                  <div className="rdc-tags">
                    {area.keyAreas.slice(0, 3).map((tag) => (
                      <span key={tag} className="rdc-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="rdc-cta">Explore research →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedArea && (
        <div
          className="research-modal-backdrop"
          onClick={() => setSelectedArea(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="research-modal-title"
        >
          <div
            className="research-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="research-modal-media">
              <img src={selectedArea.image} alt={selectedArea.title} />
              <button
                type="button"
                className="research-modal-close"
                onClick={() => setSelectedArea(null)}
                aria-label="Close research details"
              >
                ✕
              </button>
              <span className="rdc-badge">{selectedArea.category}</span>
            </div>

            <div className="research-modal-content">
              <h2 id="research-modal-title">{selectedArea.title}</h2>
              <p className="research-modal-desc">{selectedArea.fullDesc}</p>

              <div className="research-modal-areas">
                <h4>Key Areas of Research</h4>
                <ul>
                  {selectedArea.keyAreas.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
