export const PROJECT_CATEGORIES = [
  "All",
  "AI & Safety",
  "Cloud & Threat Intel",
  "IoT & Healthcare",
  "Data & Enterprise",
];

export const PROJECTS_DATA = [
  {
    id: 1,
    slug: "track-llm",
    category: "AI & Safety",
    status: "Active Research",
    domain: "Trustworthy AI & LLM Safety",
    image: "/research/agentic-ai.jpg",
    title:
      "TRACK-LLM: Transparency, Risk Assessment, Context & Knowledge for Large Language Models",
    desc: "Researching transparency frameworks, risk assessment methodologies, and contextual reliability in Large Language Models.",
    overview:
      "TRACK-LLM establishes principled frameworks to audit, evaluate, and improve the transparency, contextual reliability, and risk resilience of Large Language Models deployed in high-stakes cybersecurity, governance, and societal applications.",
    objectives: [
      "Design transparent auditing and explainability benchmarks for Large Language Models",
      "Develop structured risk assessment methodologies for hallucination, bias, and safety failures",
      "Strengthen contextual grounding and factual knowledge verification in domain-specific LLMs",
      "Establish trustworthy deployment guardrails for critical public and enterprise AI systems",
    ],
    impact:
      "Enables organizations and researchers to evaluate and deploy Large Language Models with measurable accountability, contextual accuracy, and resilience against adversarial misuse.",
  },
  {
    id: 2,
    slug: "ai-and-online-exploitation",
    category: "AI & Safety",
    status: "Active Research",
    domain: "AI Safety & Online Crime Prevention",
    image: "/research/ai-sovereignty.jpg",
    title:
      "Artificial Intelligence and Online Exploitation: Investigating Romance Scams, Messaging Scams, and Recruitment Risks",
    desc: "Investigating how AI is utilized in online exploitation, syndicated romance scams, fraudulent messaging, and illicit recruitment pipelines.",
    overview:
      "Combining technical investigation with first-hand insights from insiders and trafficking survivors, this research examines how generative AI is industrialising online scams and designs detection frameworks, policy guidance, and protective countermeasures for vulnerable communities.",
    objectives: [
      "Analyze how generative AI accelerates syndicated romance and messaging scam operations",
      "Map illicit digital recruitment pipelines and social-engineering tactics used by scam networks",
      "Develop AI-assisted detection indicators for deceptive conversational patterns",
      "Inform national and international online safety frameworks and survivor-centered interventions",
    ],
    impact:
      "Provides empirical evidence and actionable countermeasures to combat AI-enabled cybercrime, protecting citizens and vulnerable groups from online exploitation.",
  },
  {
    id: 3,
    slug: "cloud-threat-trust-modeling",
    category: "Cloud & Threat Intel",
    status: "Active Research",
    domain: "Cloud Security & Hypervisor Defense",
    image: "/research/cloud-soft-sensors.jpg",
    title:
      "Threat Modeling, Trust Modeling, and Development of Secure Platform in Cloud Environments",
    desc: "Developing formal trust models, hypervisor security layers (SEDO), and secure cloud platforms.",
    overview:
      "Introduces formal logical and quantitative trust models alongside the Security Enabled Data Object (SEDO) hypervisor kernel layer to safeguard cloud tenant assets against malicious insider threats and rogue provider or administrator operations.",
    objectives: [
      "Build kernel-level Security Enabled Data Object (SEDO) soft sensors inside cloud hypervisors",
      "Restore verifiable asset control to cloud tenants over sensitive virtual machine workloads",
      "Develop logical and quantitative formal trust models for evaluating cloud providers",
      "Deliver centralized visibility, continuous monitoring, and resilient cloud management",
    ],
    impact:
      "Addresses tenant lack of asset control in shared cloud infrastructure, enabling high-assurance cloud adoption for sensitive government, enterprise, and research workloads.",
  },
  {
    id: 4,
    slug: "aiotm-secure-iot-platform",
    category: "IoT & Healthcare",
    status: "Active Research",
    domain: "Internet of Things & Middleware Security",
    image: "/research/iot-security.jpg",
    title:
      "AIoTm – Secure, Scalable and Interoperable Platform for Internet of Things",
    desc: "Building a secure, scalable, and interoperable middleware and management platform for heterogeneous IoT deployments.",
    overview:
      "AIoTm provides a unified, security-first middleware and device management architecture capable of registering, authenticating, and orchestrating heterogeneous IoT ecosystems across smart infrastructure, surveillance, utilities, and healthcare.",
    objectives: [
      "Establish unique naming, cryptographic identification, and secure registration for IoT devices",
      "Provide scalable, interoperable middleware bridging heterogeneous sensors and protocols",
      "Enable concurrent event processing for high-velocity IoT telemetry streams",
      "Protect connected deployments against unauthorized access, spoofing, and network intrusion",
    ],
    impact:
      "Empowers smart cities, industrial systems, and public infrastructure to deploy large-scale IoT networks securely without vendor lock-in.",
  },
  {
    id: 5,
    slug: "advanced-threat-collection-platforms",
    category: "Cloud & Threat Intel",
    status: "Active Research",
    domain: "Threat Intelligence & Malware Analysis",
    image: "/research/cloud-trust.jpg",
    title: "Advanced Threat Collection Platforms",
    desc: "Designing threat intelligence and malware capture systems to monitor and analyze evolving cyber threats.",
    overview:
      "Designs distributed threat-collection sensors, honeypot infrastructures, and automated malware capture pipelines to continuously observe, classify, and analyze emerging attack vectors and adversary techniques.",
    objectives: [
      "Deploy scalable sensor and honeypot architectures for continuous threat telemetry capture",
      "Automate malware collection, sandboxing, and behavioral classification",
      "Generate actionable cyber threat intelligence feeds for proactive defense",
      "Track evolving adversary tactics across network, cloud, and connected-device surfaces",
    ],
    impact:
      "Strengthens early-warning cyber defense capabilities by turning live attack telemetry into structured, actionable threat intelligence.",
  },
  {
    id: 6,
    slug: "amrita-big-data-framework",
    category: "Data & Enterprise",
    status: "Active Research",
    domain: "Big Data Security & Real-Time Analytics",
    image: "/research/big-data.jpg",
    title: "Amrita Big Data Framework",
    desc: "High-availability distributed parallel database and machine learning analytics engine for streaming IoT and security data.",
    overview:
      "Delivers an auto-scalable, high-availability Big Data analytics platform built to ingest, store, and methodically analyze massive streaming IoT and cybersecurity datasets for real-time reporting and decision-supportive intelligence.",
    objectives: [
      "Engineer auto-scalable distributed parallel databases with high availability",
      "Build multi-source data adaptors compatible with diverse IoT and security telemetry streams",
      "Implement incremental, rule-based, and machine-learning-driven data mining engines",
      "Parallelize predictive analytics and auto-alert monitoring on Hadoop and Spark clusters",
    ],
    impact:
      "Enables instantaneous situational awareness and predictive alerting over massive streaming datasets while addressing shared-platform security challenges.",
  },
  {
    id: 7,
    slug: "backdoor-analysis-enterprise-applications",
    category: "Data & Enterprise",
    status: "Active Research",
    domain: "Application & Software Supply-Chain Security",
    image: "/research/security-visualization.jpg",
    title: "Backdoor Analysis of Enterprise Applications",
    desc: "Automated vulnerability and backdoor detection across complex enterprise software stacks.",
    overview:
      "Develops automated static, dynamic, and behavioral program analysis methodologies to uncover hidden backdoors, unauthorized access paths, and subtle security vulnerabilities embedded inside large enterprise software stacks.",
    objectives: [
      "Automate detection of hidden backdoors and covert logic across enterprise codebases",
      "Combine static code inspection with runtime anomaly monitoring",
      "Identify supply-chain weaknesses and unauthorized privilege escalation paths",
      "Provide actionable audit reports to harden mission-critical enterprise software",
    ],
    impact:
      "Reduces the risk of covert compromises and software supply-chain attacks in critical enterprise and public-sector applications.",
  },
  {
    id: 8,
    slug: "healthcare-security",
    externalUrl: "https://maitri-labs.ai/",
    category: "IoT & Healthcare",
    status: "Active Research",
    domain: "Medical Device & Remote Healthcare Security",
    image: "/research/healthcare-security.jpg",
    title: "Healthcare Security",
    desc: "Securing connected medical devices, wearable sensors, implantable devices, and remote healthcare cloud architectures.",
    overview:
      "Protects human safety and sensitive clinical data across smart, low-cost connected medical ecosystems—spanning wearable health monitors, Implantable Medical Devices (IMDs), mobile communications, and cloud-backed remote healthcare platforms.",
    objectives: [
      "Secure remote healthcare delivery across mobile networks and cloud infrastructures",
      "Harden connected clinical instruments and hospital IoT ecosystems against exploitation",
      "Protect Wearable and Implantable Medical Devices (IMDs) with lightweight security",
      "Ensure end-to-end privacy, integrity, and regulatory compliance for patient health data",
    ],
    impact:
      "Safeguards patient lives and medical privacy while enabling affordable, resilient connected healthcare for aging and chronic-care populations.",
  },
];

export const WHITEPAPERS = [
  {
    id: "wp-ai-sovereignty-2026",
    title: "From Data Dependencies to Digital Destiny: An AI Sovereignty Blueprint for India and the Global South",
    year: "2026",
    thematicArea: "AI Sovereignty & Infrastructure",
    badgeTheme: "teal",
    authors: "Dr. Sivaramakrishnan R. Guruvayur, Dr. Krishnashree Achuthan",
    leadAuthor: "Dr. Sivaramakrishnan R. Guruvayur",
    desc: "A strategic architectural and policy blueprint establishing foundational pillars for computational independence, indigenous language foundation models, data sovereignty safeguards, talent ecosystems, and cyber-resilient national infrastructure for India and the Global South. Prepared by the AI Safety Research Lab, Amrita Center for Cybersecurity Systems and Networks (India AI Impact Summit 2026 Edition, with nasscom ai).",
    pdfUrl: "/whitepapers/ai-sovereignty-blueprint-2026.pdf",
    fileName: "AI-Sovereignty-Blueprint-India-Global-South-2026.pdf",
  },
  {
    id: "wp-agentic-ai-safety-2026",
    title: "Agentic AI Safety Framework for India and the Global South",
    year: "2026",
    thematicArea: "AI Safety & Governance",
    badgeTheme: "cyan",
    authors: "Dr. Sivaramakrishnan R. Guruvayur, Dr. Krishnashree Achuthan, Dr. Vysakh Kani Kolil",
    leadAuthor: "Dr. Sivaramakrishnan R. Guruvayur",
    desc: "A comprehensive framework articulating technical safety protocols, agent alignment benchmarks, autonomous system governance, and risk mitigation strategies tailored for India and emerging economies in the Global South. Published following the AI Safety Conclave at Amrita.",
    pdfUrl: "https://webfiles.amrita.edu/2026/01/ai-safety-conclave-whitepaper.pdf",
    fileName: "ai-safety-conclave-whitepaper.pdf",
  },
];

