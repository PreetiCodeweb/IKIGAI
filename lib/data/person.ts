export const person = {
  name: "Preeti Sasmal",
  brand: "PREETI SASMAL",
  roleLine: "AI Engineer · ML Enthusiast · Research Explorer",
  locationNote: "Computer Science undergraduate, Haldia Institute of Technology",
  email: "sasmalpreeti@gmail.com",
  phone: "+91 8777518526",
  github: "https://github.com/PreetiCodeweb",
  linkedin: "https://www.linkedin.com/in/preeti-s-6a8a92305/",
} as const;

export const taglines = {
  primary: ["Dream.", "Build.", "Innovate."] as const,
  secondary: "I build things that think.",
  supporting:
    "Exploring the frontiers of intelligence, building meaningful systems, and turning ideas into reality.",
  heroDescription:
    "Exploring the frontiers of intelligence, building intelligent systems, and turning ideas into reality.",
} as const;

export const introductions = {
  short:
    "I'm Preeti Sasmal, a Computer Science undergraduate at Haldia Institute of Technology, interested in Machine Learning, Agentic AI, Software Engineering and building intelligent systems.",
  long: "I enjoy exploring ideas from first principles, understanding the mathematics behind algorithms and translating technical concepts into meaningful products. My interests lie at the intersection of AI research, software engineering and creative problem-solving.",
  about:
    "I enjoy exploring ideas from first principles, understanding the mathematics behind algorithms and translating technical concepts into meaningful products.",
} as const;

export const interests = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    summary: "Models, mathematics, and systems that learn from data.",
  },
  {
    id: "software",
    title: "Software Engineering",
    summary: "Products with clear architecture, honest interfaces, and care.",
  },
  {
    id: "research",
    title: "Research & Innovation",
    summary: "Questions first, then experiments that can be checked.",
  },
  {
    id: "creativity",
    title: "Creativity & Exploration",
    summary: "Imagination, craft, and the aesthetic side of technical work.",
  },
] as const;

export const education = [
  {
    school: "Haldia Institute of Technology",
    place: "Haldia, West Bengal",
    detail: "B.Tech in Computer Science Engineering",
    period: "Aug 2026 – Present",
  },
  {
    school: "Delhi Public School, Ruby Park",
    place: "Kolkata",
    detail: "Class XII (CBSE) 92.80%, Class X (CBSE) 95.40%",
    period: "Jan 2017 – Apr 2026",
  },
] as const;

export const resume = {
  publicPath: "/resume/Preeti_Sasmal_resume.pdf",
  filename: "Preeti_Sasmal_resume.pdf",
} as const;
