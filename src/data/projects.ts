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
];
