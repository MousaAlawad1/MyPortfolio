export interface SkillItem {
  name: string;
  level: "confirmed" | "exploring";
}

export interface SkillCategory {
  title: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    items: [
      { name: "React", level: "confirmed" },
      { name: "TypeScript", level: "confirmed" },
      { name: "JavaScript", level: "confirmed" },
      { name: "HTML5", level: "confirmed" },
      { name: "CSS3", level: "confirmed" },
      { name: "Tailwind CSS", level: "confirmed" },
      { name: "Responsive UI", level: "confirmed" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", level: "confirmed" },
      { name: "REST APIs", level: "confirmed" },
      { name: "Authentication", level: "exploring" },
      { name: "Database Design", level: "exploring" },
      { name: "Server Architecture", level: "exploring" },
    ],
  },
  {
    title: "Algorithms & CS",
    items: [
      { name: "Binary Search Trees", level: "confirmed" },
      { name: "AVL Trees", level: "confirmed" },
      { name: "Tree Traversal", level: "confirmed" },
      { name: "Data Structures", level: "confirmed" },
      { name: "Algorithm Visualization", level: "confirmed" },
      { name: "Complexity Analysis", level: "confirmed" },
    ],
  },
  {
    title: "Tooling",
    items: [
      { name: "Git", level: "confirmed" },
      { name: "GitHub", level: "confirmed" },
      { name: "VS Code", level: "confirmed" },
      { name: "Linux", level: "confirmed" },
      { name: "npm", level: "confirmed" },
      { name: "Vite", level: "confirmed" },
      { name: "Proteus", level: "confirmed" },
    ],
  },
  {
    title: "AI / Learning",
    items: [
      { name: "AI Study Projects", level: "confirmed" },
      { name: "Prompt Engineering", level: "exploring" },
      { name: "Educational Tooling", level: "confirmed" },
      { name: "Experimentation", level: "exploring" },
    ],
  },
];
