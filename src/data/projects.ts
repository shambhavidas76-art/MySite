export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  github: string;
  year: string;
  category:
    | "AI & Systems"
    | "Tooling & Architecture"
    | "Foundations & DSA";
  featured: boolean;
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: "1",
    name: "Tone Sentiment Analyzer",
    tagline: "Granular linguistic polarity and tone classification",
    description:
      "A TypeScript NLP engine that dissects natural language text beyond binary sentiment, detecting nuanced emotional registers, urgency, and stylistic tone.",
    tech: ["TypeScript", "NLP", "Text Classification", "Node.js"],
    github: "https://github.com/shambhavidas76-art/Tone-sentiment-analyzer",
    year: "2024",
    category: "AI & Systems",
    featured: true,
    highlights: [
      "Multi-dimensional scoring pipeline for tone intensity and sentiment valence",
      "Modular rule-based and statistical heuristics in pure TypeScript",
      "Low-latency text tokenization and sentiment lexicon evaluation",
    ],
  },
  {
    id: "2",
    name: "NitroStack Exploration",
    tagline: "Full-stack framework internals for MCP and AI-native apps",
    description:
      "Deep exploration into NitroStack's TypeScript architecture for building Model Context Protocol (MCP) servers, composable agents, and tool-augmented applications.",
    tech: ["TypeScript", "Model Context Protocol", "Decorators", "Dependency Injection"],
    github: "https://github.com/shambhavidas76-art/nitrostack",
    year: "2024",
    category: "Tooling & Architecture",
    featured: true,
    highlights: [
      "Investigated runtime tool schemas and dynamic RPC dispatch",
      "Explored decoupled decorator-driven controller design",
      "Built test harnesses for agentic context exchange",
    ],
  },
  {
    id: "3",
    name: "Nitro Template",
    tagline: "Interactive generative UI & widget scaffolding",
    description:
      "Scaffolding and component primitives for rich interactive widget experiences powered by NitroStack, facilitating real-time UI streaming and agent interaction.",
    tech: ["TypeScript", "NitroStack", "Interactive Widgets", "Client Architecture"],
    github: "https://github.com/shambhavidas76-art/nitro",
    year: "2024",
    category: "Tooling & Architecture",
    featured: true,
    highlights: [
      "Standardized component lifecycle for agent-rendered artifacts",
      "Minimal runtime overhead with zero extraneous styling baggage",
      "Clean separation between state synchronization and presentation",
    ],
  },
  {
    id: "4",
    name: "LeetCode & DSA Practice",
    tagline: "Rigorous algorithmic problem solving in modern C++",
    description:
      "Comprehensive repository of algorithmic solutions covering graph theory, dynamic programming, tree traversals, and amortized complexity optimizations.",
    tech: ["C++", "Algorithms", "Data Structures", "Competitive Programming"],
    github: "https://github.com/shambhavidas76-art/LeetCode",
    year: "2023 - Present",
    category: "Foundations & DSA",
    featured: true,
    highlights: [
      "Emphasis on optimal asymptotic bounds: time O(N) and auxiliary space O(1)",
      "Systematic categorization: Graphs, Disjoint Sets, DP, Monotonic Stacks",
      "Readable, standard C++20 conventions without obfuscation",
    ],
  },
  {
    id: "5",
    name: "OOPSBannerApp",
    tagline: "Object-oriented design patterns & banner engine in Java",
    description:
      "A hands-on implementation of core object-oriented principles, polymorphism, encapsulation, and modular design patterns in idiomatic Java.",
    tech: ["Java", "OOP Principles", "Design Patterns", "Clean Code"],
    github: "https://github.com/shambhavidas76-art/OOPSBannerApp",
    year: "2023",
    category: "Tooling & Architecture",
    featured: false,
    highlights: [
      "Decoupled rendering abstractions and state machines",
      "Strict adherence to SOLID architectural guidelines",
      "Unit-tested component hierarchy with clear interface contracts",
    ],
  },
  {
    id: "6",
    name: "STEP Engineering Assignments",
    tagline: "Full-stack web services, relational schemas, and systems",
    description:
      "Curated engineering projects from the STEP program, covering normalized relational databases, transactional integrity, backend services, and modular UI.",
    tech: ["JavaScript", "SQL", "Full-Stack Services", "Software Engineering"],
    github: "https://github.com/shambhavidas76-art/STEP-All-Assignments",
    year: "2023",
    category: "Foundations & DSA",
    featured: false,
    highlights: [
      "Database schema normalization and indexing strategies",
      "RESTful API design with structured error propagation",
      "Clean engineering workflows and version-controlled milestones",
    ],
  },
  {
    id: "7",
    name: "Archie",
    tagline: "Interactive system-design simulation board",
    description:
      "An interactive system-design board where you describe architecture changes, watch the diagram evolve, and simulate real traffic to see bottlenecks, failures, and the numbers behind them. Built for engineers designing systems and students practising system-design interviews.",
    tech: ["React", "React Flow", "Hono", "TypeScript", "System Design"],
    github: "https://github.com/shambhavidas76-art/Archie",
    year: "2026",
    category: "Tooling & Architecture",
    featured: false,
    highlights: [
      "Describe architecture changes in natural language",
      "Real-time diagram evolution and simulation",
      "Bottleneck and failure visualization with quantitative metrics",
    ],
  },
  {
    id: "8",
    name: "QR Generator",
    tagline: "Quick QR code generation utility",
    description:
      "A lightweight JavaScript utility for generating QR codes from input text or URLs. Simple, client-side QR code generation without external dependencies.",
    tech: ["JavaScript", "QR Code", "Canvas", "HTML5"],
    github: "https://github.com/shambhavidas76-art/QR-generator",
    year: "2024",
    category: "Foundations & DSA",
    featured: false,
    highlights: [
      "Client-side generation with no backend required",
      "Support for URLs and custom text input",
      "Lightweight and dependency-free",
    ],
  },
  {
    id: "9",
    name: "Heritage-X",
    tagline: "AI-assisted digital heritage archive",
    description:
      "A source-linked, human-verified digital archive for preserving India's living heritage through AI-assisted transcription, structuring, search, map exploration, risk scoring, and practitioner discovery.",
    tech: ["TypeScript", "AI/ML", "Search", "Database", "Full-Stack"],
    github: "https://github.com/shambhavidas76-art/Heritage-X",
    year: "2024",
    category: "AI & Systems",
    featured: false,
    highlights: [
      "AI-assisted transcription and structuring of heritage data",
      "Search and map exploration for cultural sites",
      "Risk scoring and practitioner discovery features",
    ],
  },
  {
    id: "10",
    name: "HHGOA-TASK2",
    tagline: "Hacker House Goa Task 2 - Voice RAG system",
    description:
      "Voice RAG system implementing speech-to-text, hybrid retrieval, and grounded answers with a 7.87 ms P50 latency against a 200 ms budget. Features three-layer guardrails and 241 tests.",
    tech: ["Python", "FastAPI", "Speech-to-Text", "RAG", "Guardrails"],
    github: "https://github.com/shambhavidas76-art/HHGOA-TASK2",
    year: "2026",
    category: "AI & Systems",
    featured: false,
    highlights: [
      "Speech-to-text with grounded retrieval",
      "Hybrid search optimization for 200ms budget",
      "Three-layer guardrails and 241 test coverage",
    ],
  },
  {
    id: "11",
    name: "STEP Semester 3",
    tagline: "STEP program semester 3 projects",
    description:
      "Java-based full-stack projects from the STEP program's third semester, covering relational databases, backend services, and modular UI implementations.",
    tech: ["Java", "Spring", "SQL", "Full-Stack", "REST APIs"],
    github: "https://github.com/shambhavidas76-art/STEP_semester_3",
    year: "2023",
    category: "Foundations & DSA",
    featured: false,
    highlights: [
      "Java Spring backend with relational database integration",
      "Modular UI components and RESTful API design",
      "STEP program engineering workflows",
    ],
  },
  {
    id: "12",
    name: "MySite",
    tagline: "Personal portfolio website",
    description:
      "A modern, responsive portfolio website built with Next.js 16, Three.js 3D backgrounds, and a Pink Pantone color theme. Features animated transitions, system-design projects showcase, and contact functionality.",
    tech: ["Next.js", "TypeScript", "Three.js", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/shambhavidas76-art/MySite",
    year: "2026",
    category: "Foundations & DSA",
    featured: true,
    highlights: [
      "Next.js 16 with app router",
      "Pink Pantone color theme with 3D animated elements",
      "Responsive design with smooth animations",
      "Integrated contact and GitHub links",
    ],
  },
];