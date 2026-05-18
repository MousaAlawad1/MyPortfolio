import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { getGitHubRepos } from "../hooks/useGitHubRepos";
import { profile } from "../data/profile";
import { useLanguage } from "../context/LanguageContext";
import type { GitHubRepo } from "../data/projects";

function formatDate(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  } catch {
    return "Unknown";
  }
}

export default function GitHubSnapshot() {
  const ref = useScrollReveal();
  const { t, lang } = useLanguage();
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    getGitHubRepos().then(({ repos: r, error: e }) => {
      setRepos(r);
      setError(e);
      setLoading(false);
    });
  }, []);

  const mostActive = repos.length > 0 ? repos[0] : null;
  const languages = Array.from(new Set(repos.map((r) => r.language).filter(Boolean)));

  return (
    <section id="github" ref={ref} className="py-20 md:py-[140px] px-6 md:px-[60px] bg-[var(--color-bg-secondary)]" aria-label="GitHub Activity Snapshot">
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
            {t("github.label")}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-serif text-[32px] sm:text-[42px] md:text-[52px] font-light leading-[1.1] text-[var(--color-text-primary)] mb-12"
        >
          {t("github.headline")}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-[600px] bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-8"
        >
          {loading ? (
            <div className="space-y-4">
              <div className="skeleton h-6 w-48 rounded-sm" />
              <div className="skeleton h-4 w-64 rounded-sm" />
              <div className="skeleton h-4 w-56 rounded-sm" />
              <div className="skeleton h-4 w-40 rounded-sm" />
              <div className="skeleton h-10 w-40 rounded-sm mt-4" />
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-[6px] h-[6px] rounded-full bg-[var(--color-accent-gold)]" />
                <span className="font-mono text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--color-accent-gold)]">
                  {t("github.label")}
                </span>
              </div>
              <p className="font-mono text-[14px] text-[var(--color-text-secondary)] mb-6" dir="ltr">
                @{profile.github}
              </p>
              {error && (
                <p className="font-mono text-[11px] text-[var(--color-text-muted)] mb-4 py-2 px-3 bg-[var(--color-bg-primary)] rounded-[var(--radius-card)] border border-[var(--color-border)]">
                  {t("github.unavailable")}
                </p>
              )}
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-normal uppercase tracking-[0.15em] text-[var(--color-text-muted)]">{t("github.repos")}</span>
                  <span className="font-sans text-[15px] text-[var(--color-text-primary)]">{repos.length}</span>
                </div>
                <div className="h-[1px] bg-[var(--color-border-subtle)]" />
                {mostActive && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-normal uppercase tracking-[0.15em] text-[var(--color-text-muted)]">{t("github.mostActive")}</span>
                      <span className="font-sans text-[14px] text-[var(--color-text-primary)]">{mostActive.name}</span>
                    </div>
                    <div className="h-[1px] bg-[var(--color-border-subtle)]" />
                  </>
                )}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-normal uppercase tracking-[0.15em] text-[var(--color-text-muted)]">{t("github.languages")}</span>
                  <span className="font-sans text-[14px] text-[var(--color-text-primary)]" dir="ltr">
                    {languages.length > 0 ? languages.join(" · ") : "TypeScript · C++"}
                  </span>
                </div>
                <div className="h-[1px] bg-[var(--color-border-subtle)]" />
                {mostActive && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-normal uppercase tracking-[0.15em] text-[var(--color-text-muted)]">{t("github.lastUpdated")}</span>
                      <span className="font-sans text-[14px] text-[var(--color-text-primary)]">{formatDate(mostActive.updated_at)}</span>
                    </div>
                  </>
                )}
              </div>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center font-sans text-[13px] font-normal uppercase tracking-[0.12em] text-[var(--color-text-muted)] hover:text-[var(--color-accent-gold)] transition-all duration-200 gap-1 group"
              >
                {t("github.viewProfile")}
                <span className={`transition-transform duration-200 ${lang === "ar" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}>→</span>
              </a>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
