export const toolkit = [
  {
    group: "Languages",
    items: ["Python", "C++", "TypeScript", "JavaScript", "SQL"],
  },
  {
    group: "AI & ML",
    items: ["NumPy", "Pandas", "Scikit-learn", "TensorFlow", "PyTorch"],
  },
  {
    group: "LLM Engineering",
    items: ["RAG", "Transformers", "VectorDB"],
  },
  {
    group: "Web",
    items: ["React", "Next.js", "FastAPI", "Tailwind CSS", "REST APIs"],
  },
  {
    group: "Data & Infrastructure",
    items: [
      "PostgreSQL",
      "SQLite",
      "MongoDB",
      "Redis",
      "Git",
      "GitHub",
      "Docker",
      "Linux",
    ],
  },
] as const;

export const toolkitFlat = toolkit.flatMap((group) =>
  group.items.map((item) => ({ name: item, group: group.group })),
);
