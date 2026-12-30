export const journeyChapters = [
  {
    id: "beginning",
    date: "The Beginning",
    title: "Curiosity & Creativity",
    summary: "Curiosity, art, creativity and love for learning.",
    tags: ["Art", "Reading", "Dreaming"],
    artefact: "palette",
    island: "/assets/journey-island-palette.png",
    islandWidth: 705,
    islandHeight: 798,
    details: [
      "A love for art, books, and technology that started it all.",
      "Early days of drawing, reading, and wondering how ideas become things.",
      "The first spark of wanting to learn, make, and keep looking further.",
    ],
  },
  {
    id: "academics",
    date: "2017 – 2026",
    title: "Academic Foundations",
    summary: "DPS Ruby Park, academic achievements, mathematics and computer science.",
    tags: ["Mathematics", "Computer Science", "DPS"],
    artefact: "trophy",
    island: "/assets/journey-island-trophy.png",
    islandWidth: 682,
    islandHeight: 816,
    details: [
      "Delhi Public School, Ruby Park, Kolkata — Class XII (CBSE) 92.80%, Class X (CBSE) 95.40%.",
      "School years from January 2017 to April 2026, with a growing focus on mathematics and computer science.",
      "A steady academic base that later opened the way into computing, competitions, and research.",
    ],
  },
  {
    id: "exploring",
    date: "2025",
    title: "Exploring & Building",
    summary: "Coding, hackathons, competitions and early projects.",
    tags: ["Python", "Hackathons", "Projects"],
    artefact: "code",
    island: "/assets/journey-island-code.png",
    islandWidth: 607,
    islandHeight: 715,
    details: [
      "Second Prize at Confluence, Calcutta International School, Kolkata.",
      "Two-time WEB-VERSE winner at LOGIQUE, Delhi Public School Ruby Park.",
      "Participation in YOUTHOPIA (Heritage), DPS Newtown Hackathon, NASA Hackathon, ReConCTF'26 (IIT ISM), and DOMINION (Chennai).",
      "Web Development Executive, Tech Club — DPS Ruby Park.",
    ],
  },
  {
    id: "chapter",
    date: "2026 – Present",
    title: "A New Chapter",
    summary: "B.Tech CSE at HIT, exploring AI/ML, software engineering and research.",
    tags: ["AI/ML", "Software", "Research"],
    artefact: "crystal",
    island: "/assets/journey-island-crystal.png",
    islandWidth: 704,
    islandHeight: 820,
    details: [
      "Haldia Institute of Technology — B.Tech in Computer Science Engineering, August 2026 to present.",
      "Coding Member, ISTE Society — Haldia Institute of Technology.",
      "Exploring machine learning, software engineering, and research questions with more depth than before.",
    ],
  },
  {
    id: "beyond",
    date: "Beyond",
    title: "Beyond the Horizon",
    summary: "Research, advanced systems, global opportunities and entrepreneurial ambitions.",
    tags: ["Research", "Systems", "Ambition"],
    artefact: "portal",
    island: "/assets/journey-island-portal.png",
    islandWidth: 776,
    islandHeight: 845,
    details: [
      "A wish to go further in research and in building systems that can be trusted.",
      "Looking toward global opportunities, ambitious products, and work that still feels like discovery.",
      "The path continues — still learning, still building, still dreaming.",
    ],
  },
] as const;

export type JourneyChapter = (typeof journeyChapters)[number];
export type JourneyArtefactKind = JourneyChapter["artefact"];

export const milestones = [
  {
    year: "2024",
    sentence: "Foundations in computer science and early technical exploration",
    details: [
      "Delhi Public School, Ruby Park, Kolkata — Class XII (CBSE) 92.80%, Class X (CBSE) 95.40%, Jan 2017 – Apr 2026.",
    ],
  },
  {
    year: "2025",
    sentence: "Competitions and hackathons, including Confluence and LOGIQUE",
    details: [
      "Second Prize at Confluence, Calcutta International School, Kolkata.",
      "Two-time WEB-VERSE winner at LOGIQUE, Delhi Public School Ruby Park.",
      "Participation in YOUTHOPIA (Heritage), DPS Newtown Hackathon, NASA Hackathon, ReConCTF'26 (IIT ISM), and DOMINION (Chennai).",
      "Web Development Executive, Tech Club — DPS Ruby Park.",
    ],
  },
  {
    year: "2026",
    sentence: "First year of B.Tech Computer Science at Haldia Institute of Technology",
    details: [
      "Haldia Institute of Technology, Haldia, West Bengal — B.Tech in Computer Science Engineering, Aug 2026 – Present.",
      "Coding Member, ISTE Society — Haldia Institute of Technology.",
    ],
  },
] as const;

export const achievements = [
  "Second Prize at Confluence, Calcutta International School, Kolkata",
  "Two-time WEB-VERSE winner at LOGIQUE, Delhi Public School Ruby Park",
  "Participation in YOUTHOPIA (Heritage), DPS Newtown Hackathon, NASA Hackathon, ReConCTF'26 (IIT ISM), and DOMINION (Chennai)",
] as const;

export const positions = [
  "Web Development Executive, Tech Club — DPS Ruby Park",
  "Coding Member, ISTE Society — Haldia Institute of Technology",
  "Hosted and volunteered at multiple school-organised events",
] as const;
