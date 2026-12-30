export type ProjectStatus = "Live" | "Research in progress";

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectMetricIcon = "chart" | "tools" | "globe" | "language" | "flask";

export type ProjectMetric = {
  value: string;
  label: string;
  icon: ProjectMetricIcon;
};

export type ProjectVisual = "ledger" | "polyglot" | "options" | "generic";

export type ProjectShowcase = {
  kicker: string;
  blurb: string;
  metrics: ProjectMetric[];
  visual: ProjectVisual;
  illustration: string | null;
  illustrationAlt: string;
  layout: "art-left" | "stats-left";
  displayTitle?: string[];
};

export type Project = {
  slug: string;
  sceneId: string;
  title: string;
  category: string;
  stack: string[];
  github: string | null;
  live: string | null;
  status: ProjectStatus;
  summary: string;
  oneLiner: string;
  colorCue: string;
  overview: string;
  problem: string;
  architecture: string[];
  implementation: string[];
  evaluation: string[];
  honesty: string;
  challenges: string[];
  results: string[];
  limitations: string[];
  future: string[];
  screenshots: ProjectScreenshot[];
  researchAreas?: string[];
  showcase?: ProjectShowcase;
};

export function getProjectShowcase(project: Project): ProjectShowcase {
  if (project.showcase) return project.showcase;

  const research = project.status === "Research in progress";
  return {
    kicker: research ? `${project.category} · Research in Progress` : project.category,
    blurb: project.summary,
    metrics: research
      ? [{ value: "Research", label: "in Progress", icon: "flask" }]
      : [],
    visual: "generic",
    illustration: project.screenshots[0]?.src ?? null,
    illustrationAlt: project.screenshots[0]?.alt ?? `${project.title} illustration`,
    layout: "art-left",
  };
}

export const projects: Project[] = [
  {
    slug: "ledgermind",
    sceneId: "ledgermind",
    title: "LedgerMind",
    category: "FinTech · Machine Learning · Full-Stack Engineering",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Scikit-learn", "Redis"],
    github: "https://github.com/PreetiCodeweb/LedgerMind---A-CRUD-app",
    live: "https://ledgermind-0f39.onrender.com",
    status: "Live",
    summary:
      "An intelligent financial research operations platform designed to manage clients, portfolios, research notes and support workflows.",
    oneLiner: "A financial research desk with roles, models, and confirmation-gated writes.",
    colorCue: "#D9A9BE",
    overview:
      "LedgerMind is a full-stack operations platform for a financial research desk. It organises clients, portfolios, research notes, and support tickets, then adds machine-learning helpers for ticket priority and client risk. An assistant can read across the desk and propose writes that stay pending until a person confirms them.",
    problem:
      "Research operations scatter across notes, portfolios, and support queues. Priority and risk judgements are easy to make inconsistently, and an assistant that can write without a confirmation step is unsafe for this kind of desk.",
    architecture: [
      "Next.js and TypeScript for the application surface, with role-aware views for Analyst, Ops lead, and Admin.",
      "PostgreSQL as the system of record for clients, portfolios, notes, and tickets.",
      "Redis for supporting application workflows.",
      "Scikit-learn models for ticket-priority classification and client-risk regression.",
      "An assistant with 18 tools: 16 read tools and 2 confirmation-based write actions.",
    ],
    implementation: [
      "Three-role access control: Analyst, Ops lead, and Admin.",
      "Three-class logistic regression for ticket priority.",
      "Ridge regression for client risk.",
      "Writes stay pending until explicit confirmation.",
    ],
    evaluation: [
      "Resume metrics: 97.8% accuracy and 0.95 macro F1 on 225 held-out synthetic tickets.",
      "Checked-in training notes also record macro F1 0.947. The resume figure is the rounded public number; 0.947 is the more precise training-note figure.",
      "Ridge regression for client risk: 0.0025 MAE on 200 held-out synthetic records.",
    ],
    honesty:
      "Evaluation data is synthetic. These numbers measure fit to a controlled demo distribution. They are not real-world financial validation.",
    challenges: [
      "Keeping role boundaries visible in the interface so Analyst, Ops lead, and Admin do not share the same powers.",
      "Separating assistant reads from writes, and requiring confirmation before any write is applied.",
      "Reporting model metrics without implying live-market performance.",
    ],
    results: [
      "A working research desk with clients, portfolios, notes, tickets, risk views, and an assistant.",
      "Ticket-priority and client-risk models evaluated on held-out synthetic records.",
      "Confirmation gate for the two write tools.",
    ],
    limitations: [
      "Synthetic evaluation does not establish real-world financial validity.",
      "The assistant is a desk helper, not an autonomous operator.",
    ],
    future: [
      "Replace synthetic evaluation sets with a documented, consented real-world protocol if such data ever becomes available.",
      "Expand audit views around confirmation-gated writes.",
    ],
    showcase: {
      kicker: "FinTech · AI · Full Stack",
      blurb:
        "A financial research operations desk for clients, portfolios, research notes and support tickets, with 3-role access control.",
      metrics: [
        { value: "97.8%", label: "ticket accuracy", icon: "chart" },
        { value: "18", label: "assistant tools", icon: "tools" },
      ],
      visual: "ledger",
      illustration: "/images/projects/showcase/ledgermind.png",
      illustrationAlt: "LedgerMind dashboard laptop resting on books with crystals, flowers, and a glowing orb",
      layout: "art-left",
    },
    screenshots: [
      {
        src: "/images/projects/ledgermind/dashboard.png",
        alt: "LedgerMind dashboard screenshot",
        caption: "Dashboard",
      },
      {
        src: "/images/projects/ledgermind/clients.png",
        alt: "LedgerMind clients screenshot",
        caption: "Clients",
      },
      {
        src: "/images/projects/ledgermind/client-profile.png",
        alt: "LedgerMind client profile screenshot",
        caption: "Client profile",
      },
      {
        src: "/images/projects/ledgermind/portfolios.png",
        alt: "LedgerMind portfolios screenshot",
        caption: "Portfolios",
      },
      {
        src: "/images/projects/ledgermind/notes.png",
        alt: "LedgerMind research notes screenshot",
        caption: "Research notes",
      },
      {
        src: "/images/projects/ledgermind/tickets.png",
        alt: "LedgerMind tickets screenshot",
        caption: "Tickets",
      },
      {
        src: "/images/projects/ledgermind/risk.png",
        alt: "LedgerMind risk screenshot",
        caption: "Risk",
      },
      {
        src: "/images/projects/ledgermind/assistant.png",
        alt: "LedgerMind assistant screenshot",
        caption: "Assistant",
      },
      {
        src: "/images/projects/ledgermind/role-switch.png",
        alt: "LedgerMind role switch screenshot",
        caption: "Role switch",
      },
      {
        src: "/images/projects/ledgermind/admin.png",
        alt: "LedgerMind admin screenshot",
        caption: "Admin",
      },
      {
        src: "/images/projects/ledgermind/audit.png",
        alt: "LedgerMind audit screenshot",
        caption: "Audit",
      },
    ],
  },
  {
    slug: "polyglot-scholar",
    sceneId: "polyglot",
    title: "Polyglot Scholar",
    category: "Agentic AI · RAG · Multilingual Research Automation",
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "Redis"],
    github: "https://github.com/PreetiCodeweb/Polyglot_Scholar",
    live: "https://polyglot-scholar.onrender.com",
    status: "Live",
    summary:
      "A multilingual research-paper agent that discovers academic papers, translates them into English working copies and creates citation-grounded research material.",
    oneLiner: "A research agent that finds papers, translates working copies, and cites its sources.",
    colorCue: "#BFD7F0",
    overview:
      "Polyglot Scholar discovers academic papers, translates them into English working copies, and produces citation-grounded research material. It is built as an agentic research workflow rather than a single search box.",
    problem:
      "Relevant papers are scattered across catalogues and languages. A useful research assistant has to retrieve, translate, and keep claims tied to passages rather than inventing a fluent summary.",
    architecture: [
      "Python and FastAPI for the research services.",
      "React for the discovery, library, and reading surfaces.",
      "PostgreSQL and Redis for stored papers, jobs, and supporting state.",
      "Sources: arXiv, OpenAlex, Semantic Scholar, and Unpaywall.",
      "Hybrid retrieval, citation-grounded summaries, passage-level reading guides, and PDF/DOCX report generation.",
    ],
    implementation: [
      "Paper discovery across the listed scholarly sources.",
      "Translation into English working copies.",
      "Hybrid retrieval over the collected corpus.",
      "Citation-grounded summaries and passage-level reading guides.",
      "PDF and DOCX report generation.",
    ],
    evaluation: [
      "74.3% Recall@10 across 5,183 SciFact abstracts and 300 test queries, using MiniLM embeddings.",
      "87.4% language detection accuracy on 10,000 public test samples across 20 languages.",
    ],
    honesty:
      "These figures are evaluation results on public test sets. They are not a claim of perfect multilingual understanding.",
    challenges: [
      "Keeping retrieval and generation tied to citations.",
      "Treating translation as a working copy, not as a substitute for the original paper.",
      "Making reading guides useful at passage level without pretending to perfect full-paper understanding.",
    ],
    results: [
      "A working multilingual research workflow with discovery, library, reading guides, and reports.",
      "Public-test retrieval and language-detection measurements as listed above.",
    ],
    limitations: [
      "Translation quality depends on the engine in use.",
      "Citation checking is not a full NLI entailment system.",
      "Some reading is abstract- or passage-level rather than perfect full-paper understanding.",
    ],
    future: [
      "Stronger citation checking if a dedicated entailment step is added and evaluated.",
      "Clearer handling of papers whose full text cannot be retrieved.",
    ],
    showcase: {
      kicker: "Agentic AI · Research",
      blurb:
        "A multilingual research-paper agent that searches academic sources, translates papers, and creates citation-grounded summaries.",
      metrics: [
        { value: "74.3%", label: "Recall@10", icon: "globe" },
        { value: "20+", label: "Languages", icon: "language" },
      ],
      visual: "polyglot",
      illustration: "/images/projects/showcase/polyglot-book.png",
      illustrationAlt: "Glowing open book with a translucent globe and orbiting language chips",
      layout: "stats-left",
    },
    screenshots: [
      {
        src: "/images/projects/polyglot-scholar/discover-search.png",
        alt: "Polyglot Scholar discovery search screenshot",
        caption: "Discover and search",
      },
      {
        src: "/images/projects/polyglot-scholar/library.png",
        alt: "Polyglot Scholar library screenshot",
        caption: "Library",
      },
      {
        src: "/images/projects/polyglot-scholar/research-ask.png",
        alt: "Polyglot Scholar research ask screenshot",
        caption: "Research ask",
      },
      {
        src: "/images/projects/polyglot-scholar/research-answer.png",
        alt: "Polyglot Scholar research answer screenshot",
        caption: "Research answer",
      },
      {
        src: "/images/projects/polyglot-scholar/reading-guide.png",
        alt: "Polyglot Scholar reading guide screenshot",
        caption: "Reading guide",
      },
      {
        src: "/images/projects/polyglot-scholar/history.png",
        alt: "Polyglot Scholar history screenshot",
        caption: "History",
      },
    ],
  },
  {
    slug: "options-research-engine",
    sceneId: "options",
    title: "Adaptive Physics-Informed Options Research Engine",
    category: "Quantitative ML · Scientific Computing · Research",
    stack: ["Python", "PyTorch", "SciPy", "Pandas"],
    github: null,
    live: null,
    status: "Research in progress",
    summary:
      "Researching physics-informed neural networks for implied-volatility residual dynamics using adaptive damped-oscillator differential equations.",
    oneLiner: "Research in progress on implied-volatility residual dynamics.",
    colorCue: "#C9B6E8",
    overview:
      "This project studies physics-informed neural networks for implied-volatility residual dynamics. The work uses adaptive damped-oscillator differential equations. It is educational research, not investment advice.",
    problem:
      "Implied-volatility residuals can behave like dynamical systems. The research question is whether a physics-informed model with adaptive damped-oscillator structure can describe those residuals under chronological evaluation.",
    architecture: [
      "Python scientific stack: PyTorch, SciPy, and Pandas.",
      "Physics-informed modelling of residual dynamics.",
      "Uncertainty-aware model ensembles as a research aim.",
      "Chronological walk-forward evaluation as a research aim.",
      "Transaction-cost-aware options backtesting as a research aim, not a completed result.",
    ],
    implementation: [
      "The public write-up is limited to the research aims already recorded for this project.",
      "No repository or live demo is confirmed, so none is linked.",
    ],
    evaluation: [
      "No completed performance metrics are published for this project.",
    ],
    honesty:
      "No completed performance metrics. Returns, accuracy, Sharpe ratios, and paper-trading results are not claimed. This is educational research, not investment advice.",
    challenges: [
      "Keeping the research honest while the experiments are unfinished.",
      "Separating a scientific visualisation of the idea from any trading claim.",
    ],
    results: [
      "Research in progress. No completed results are reported here.",
    ],
    limitations: [
      "No confirmed GitHub repository.",
      "No confirmed live demo.",
      "No completed performance metrics.",
    ],
    future: [
      "Adaptive damped-oscillator differential equations.",
      "Uncertainty-aware model ensembles.",
      "Chronological walk-forward evaluation.",
      "Transaction-cost-aware options backtesting.",
    ],
    showcase: {
      kicker: "Quantitative ML · Research in Progress",
      blurb:
        "Exploring physics-informed neural networks for implied-volatility residual dynamics.",
      metrics: [{ value: "Research", label: "in Progress", icon: "flask" }],
      visual: "options",
      illustration: "/images/projects/showcase/options.png",
      illustrationAlt: "Luminous 3D research surface with a floating crystal",
      layout: "art-left",
      displayTitle: ["Adaptive Physics-Informed", "Options Research Engine"],
    },
    screenshots: [],
    researchAreas: [
      "Adaptive damped-oscillator differential equations",
      "Uncertainty-aware model ensembles",
      "Chronological walk-forward evaluation",
      "Transaction-cost-aware options backtesting",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
