export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  created_at: string;
  topics: string[];
}

export const fallbackRepos: GitHubRepo[] = [
  {
    id: 1222660146,
    name: "DataStructerAndAlgorithm",
    full_name: "MousaAlawad1/DataStructerAndAlgorithm",
    html_url: "https://github.com/MousaAlawad1/DataStructerAndAlgorithm",
    description: "Data structures and algorithm study — includes Tree Visualizer web application for BST and AVL operations.",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-05-02T14:56:51Z",
    created_at: "2026-04-27T15:25:11Z",
    topics: [],
  },
  {
    id: 1226024703,
    name: "MousaAlawad1",
    full_name: "MousaAlawad1/MousaAlawad1",
    html_url: "https://github.com/MousaAlawad1/MousaAlawad1",
    description: "GitHub profile repository.",
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-04-12T15:51:36Z",
    created_at: "2026-04-12T15:51:36Z",
    topics: [],
  },
  {
    id: 3,
    name: "Advenaced-Programing-2",
    full_name: "MousaAlawad1/Advenaced-Programing-2",
    html_url: "https://github.com/MousaAlawad1/Advenaced-Programing-2",
    description: "Advanced Programming 2 coursework and assignments.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-04-20T12:00:00Z",
    created_at: "2026-04-15T12:00:00Z",
    topics: [],
  },
  {
    id: 4,
    name: "Ai",
    full_name: "MousaAlawad1/Ai",
    html_url: "https://github.com/MousaAlawad1/Ai",
    description: "AI study materials, tasks, and experiments.",
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-04-18T12:00:00Z",
    created_at: "2026-04-14T12:00:00Z",
    topics: [],
  },
  {
    id: 5,
    name: "MyUniWorks",
    full_name: "MousaAlawad1/MyUniWorks",
    html_url: "https://github.com/MousaAlawad1/MyUniWorks",
    description: "University programming exercises and assignments in C++.",
    language: "C++",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-04-16T12:00:00Z",
    created_at: "2026-04-13T12:00:00Z",
    topics: [],
  },
];

export const repoCategories: Record<string, string[]> = {
  "Algorithms": ["DataStructerAndAlgorithm"],
  "AI": ["Ai"],
  "Coursework": ["Advenaced-Programing-2", "MyUniWorks"],
  "Frontend": ["DataStructerAndAlgorithm"],
};
