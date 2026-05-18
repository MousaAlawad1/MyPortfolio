import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { getGitHubRepos } from "../hooks/useGitHubRepos";
import type { GitHubRepo } from "../data/projects";
import { useLanguage } from "../context/LanguageContext";

const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  "C++": "#f34b7d",
  Python: "#3572A5",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Markdown: "#083fa1",
};

function getCategory(repo: GitHubRepo): string[] {
  const cats: string[] = [];
  const name = repo.name.toLowerCase();
  const desc = (repo.description || "").toLowerCase();
  const lang = (repo.language || "").toLowerCase();
  if (name.includes("datastruct") || name.includes("algorithm") || lang === "typescript") cats.push("Algorithms");
  if (name.includes("ai") || desc.includes("ai")) cats.push("AI");
  if (name.includes("program") || name.includes("uni") || name.includes("work")) cats.push("Coursework");
  if (lang === "typescript" || lang === "javascript" || lang === "html") cats.push("Frontend");
  return cats.length > 0 ? cats : ["All"];
}

function formatDate(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  } catch {
    return "Unknown";
  }
}

export default function ProjectsGrid() {
  const ref = useScrollReveal();
  const { t, lang } = useLanguage();
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    getGitHubRepos().then(({ repos: r, error: e }) => {
      setRepos(r);
      setError(e);
      setLoading(false);
    });
  }, []);

  const categories = [
    { key: "All", label: t("projects.filterAll") },
    { key: "Frontend", label: t("projects.filterFrontend") },
    { key: "Algorithms", label: t("projects.filterAlgo") },
    { key: "AI", label: t("projects.filterAI") },
    { key: "Coursework", label: t("projects.filterCourse") },
  ];

  const filteredRepos = activeCategory === "All" ? repos : repos.filter((r) => getCategory(r).includes(activeCategory));

  return (
    <section id="projects" ref={ref} className="py-20 md:py-[140px] px-6 md:px-[60px]" aria-label="GitHub Projects">
      <div className="mx-auto" style={{ maxWidth: "var(--content-max-width)" }}>
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="h-[1px] w-[40px] bg-[var(--color-accent-gold)]" />
          <span className="font-mono text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--color-accent-gold)]">
            {t("projects.label")}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-serif text-[32px] sm:text-[42px] md:text-[52px] font-light leading-[1.1] text-[var(--color-text-primary)] mb-4"
        >
          {t("projects.headline")}
        </motion.h2>

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-mono text-[11px] text-[var(--color-text-muted)] mb-8 py-2 px-4 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-card)] inline-block">
            {t("projects.fallback")}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`font-mono text-[11px] font-normal uppercase tracking-[0.15em] px-4 py-1.5 rounded-[var(--radius-btn)] transition-all duration-200 ${
                activeCategory === cat.key
                  ? "bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)]"
                  : "bg-[var(--color-bg-card)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-border-gold)] hover:text-[var(--color-accent-gold)]"
              }`}
              aria-pressed={activeCategory === cat.key}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 skeleton h-[200px]" />
            ))}
          </div>
        )}

        {!loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRepos.map((repo, i) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 flex flex-col transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-border-gold)]"
              >
                <h3 className="font-serif text-[20px] md:text-[22px] font-normal text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-accent-pale)] transition-colors duration-200">
                  {repo.name}
                </h3>
                <p className="font-sans text-[13px] font-light text-[var(--color-text-secondary)] leading-relaxed mb-4 flex-1">
                  {repo.description || t("projects.noDesc")}
                </p>
                <div className="flex items-center gap-3 mb-4">
                  {repo.language && (
                    <span className="flex items-center gap-1.5 font-mono text-[11px] font-normal uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                      <span className="w-[8px] h-[8px] rounded-full" style={{ backgroundColor: languageColors[repo.language] || "var(--color-text-muted)" }} />
                      {repo.language}
                    </span>
                  )}
                  {repo.stargazers_count > 0 && (
                    <span className="font-mono text-[11px] text-[var(--color-warning)]">★ {repo.stargazers_count}</span>
                  )}
                </div>
                <span className="font-mono text-[10px] text-[var(--color-text-muted)] tracking-wide mb-4">
                  {t("projects.updated")} {formatDate(repo.updated_at)}
                </span>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[12px] font-normal uppercase tracking-[0.1em] text-[var(--color-text-muted)] hover:text-[var(--color-accent-gold)] transition-all duration-200 flex items-center gap-1 group/link"
                >
                  {t("projects.viewRepo")}
                  <span className={`transition-transform duration-200 ${lang === "ar" ? "group-hover/link:-translate-x-1" : "group-hover/link:translate-x-1"}`}>→</span>
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
