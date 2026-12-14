export const RESEARCH_CATEGORIES = [
  "All",
  "AI & Autonomous Systems",
  "Cloud & Infrastructure",
  "IoT & Cyber-Physical",
  "Cryptography & Data",
];

export const RESEARCH_AREAS = [
  {
    id: 1,
    slug: "agentic-ai-autonomous-cyber-defense",
    category: "AI & Autonomous Systems",
    image: "/research/agentic-ai.jpg",
    title: "Agentic AI Systems & Autonomous Cyber Defense",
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
    slug: "physical-ai-embodied-intelligence",
    category: "AI & Autonomous Systems",
    image: "/research/physical-ai.jpg",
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
    slug: "ai-sovereignty-trusted-ai-infrastructure",
    category: "AI & Autonomous Systems",
    image: "/research/ai-sovereignty.jpg",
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
    slug: "cloud-based-soft-sensors-hypervisor-re-architecture",
    category: "Cloud & Infrastructure",
    image: "/research/cloud-soft-sensors.jpg",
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
    slug: "scalable-secure-resilient-cloud-platforms",
    category: "Cloud & Infrastructure",
    image: "/research/resilient-cloud.jpg",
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
    slug: "formal-models-trust-cloud-computing",
    category: "Cloud & Infrastructure",
    image: "/research/cloud-trust.jpg",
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
    slug: "internet-of-things-iot-security",
    category: "IoT & Cyber-Physical",
    image: "/research/iot-security.jpg",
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
    slug: "cryptography-boolean-functions",
    category: "Cryptography & Data",
    image: "/research/cryptography.jpg",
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
    slug: "healthcare-security",
    category: "IoT & Cyber-Physical",
    image: "/research/healthcare-security.jpg",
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
    slug: "big-data-analytics-platform",
    category: "Cryptography & Data",
    image: "/research/big-data.jpg",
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
    slug: "automotive-security",
    category: "IoT & Cyber-Physical",
    image: "/research/automotive-security.jpg",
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
    slug: "security-data-visualization-cyber-physical-embedded-systems",
    category: "Cryptography & Data",
    image: "/research/security-visualization.jpg",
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
    slug: "security-education",
    category: "AI & Autonomous Systems",
    image: "/research/security-education.jpg",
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
