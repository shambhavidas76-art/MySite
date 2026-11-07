export interface SkillGroup {
  category: string;
  summary: string;
  items: {
    name: string;
    focus: string;
  }[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    summary: "Languages used for algorithmic problems, systems, and production code",
    items: [
      { name: "C++", focus: "Data structures, algorithms, STL, optimal complexity" },
      { name: "Python", focus: "Data analysis, NLP experiments, scripting, ML tooling" },
      { name: "TypeScript", focus: "Type systems, MCP servers, asynchronous workflows" },
      { name: "Java", focus: "Object-oriented design, design patterns, abstractions" },
      { name: "JavaScript", focus: "Modern ESNext, browser runtimes, event loops" },
    ],
  },
  {
    category: "Full-Stack & Web",
    summary: "Building performant, accessible interfaces and backend web services",
    items: [
      { name: "React & Next.js", focus: "Server components, reactive state, client routing" },
      { name: "Node.js & Express", focus: "REST services, middleware pipelines, streaming" },
      { name: "HTML5 & Modern CSS", focus: "Semantic markup, fluid typography, responsive layout" },
      { name: "Tailwind CSS", focus: "Design systems, layout tokens, zero-runtime styling" },
    ],
  },
  {
    category: "Systems & Databases",
    summary: "Storage layers, version control, protocols, and tooling",
    items: [
      { name: "Model Context Protocol (MCP)", focus: "Agentic tool calling, JSON-RPC schema protocols" },
      { name: "Git & GitHub", focus: "Trunk-based workflows, rebasing, code reviews" },
      { name: "MySQL & Relational DBs", focus: "Schema design, joins, indexing, normalization" },
      { name: "MongoDB", focus: "Document models, aggregations, flexible data schemas" },
      { name: "Linux & CLI", focus: "Shell scripting, process management, build pipelines" },
    ],
  },
  {
    category: "Active Inquiries",
    summary: "Current topics of deep study and technical curiosity",
    items: [
      { name: "Distributed Systems", focus: "Consensus, replication, fault tolerance principles" },
      { name: "Speech & Voice AI", focus: "Real-time audio streaming, speech-to-text integration" },
      { name: "Compiler Basics", focus: "Lexing, AST generation, domain-specific interpreters" },
    ],
  },
];
