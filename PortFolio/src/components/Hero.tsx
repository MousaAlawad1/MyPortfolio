import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    setLoaded(true);
  }, []);

  const heroLines = [
    t("hero.line1"),
    `${t("hero.line2a")} ${t("hero.line2b")}`,
    `${t("hero.line3a")} ${t("hero.line3b")}`,
  ];

  return (
    <section
      id="hero"
      className="min-h-[100svh] flex items-center relative overflow-hidden pt-[72px]"
      aria-label="Hero section"
    >
      {/* Background dot grid */}
      <div className="absolute inset-0 dot-grid" aria-hidden="true" />

      {/* Edge gold accent line */}
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 w-[2px] h-20 bg-[var(--color-accent-gold)] opacity-30 hidden xl:block rtl:left-8 rtl:right-auto"
        aria-hidden="true"
      />

      <div
        className="mx-auto w-full px-6 md:px-[60px] grid lg:grid-cols-[55%_45%] gap-12 lg:gap-8 items-center"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        {/* Left Column */}
        <div className="flex flex-col gap-8">
          {/* Top label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={loaded ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex items-center gap-4 rtl:flex-row-reverse"
          >
            <div className="h-[1px] w-[60px] bg-[var(--color-accent-gold)]" />
            <span className="font-mono text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--color-accent-gold)]">
              {t("hero.label")}
            </span>
          </motion.div>

          {/* Headline */}
          <h1 className="font-serif font-light leading-[0.92] text-[var(--color-text-primary)]">
            {heroLines.map((line, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.08, ease: "easeOut" }}
                className="block text-[52px] sm:text-[64px] md:text-[76px] lg:text-[86px] xl:text-[96px]"
              >
                {i === 1 ? (
                  <>
                    {t("hero.line2a")}{" "}
                    <em className="relative not-italic">
                      {t("hero.line2b")}
                      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[var(--color-accent-gold)] opacity-60 rtl:right-0 rtl:left-auto" />
                    </em>
                  </>
                ) : i === 2 ? (
                  <>
                    {t("hero.line3a")}{" "}
                    <em className="not-italic italic text-[var(--color-accent-pale)]">
                      {t("hero.line3b")}
                    </em>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            ))}
          </h1>

          {/* Sub-copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="font-sans text-[15px] font-light leading-[1.75] text-[var(--color-text-secondary)] max-w-[520px]"
          >
            {t("hero.sub")}
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
              className="inline-flex items-center font-sans text-[13px] font-medium uppercase tracking-[0.12em] px-7 py-3 rounded-[var(--radius-btn)] transition-all duration-200"
              style={{
                backgroundColor: "var(--color-accent-gold)",
                color: "var(--color-bg-primary)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(201, 169, 110, 0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {t("hero.cta1")}
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center font-sans text-[13px] font-normal uppercase tracking-[0.12em] px-7 py-3 border border-[var(--color-border)] text-[var(--color-text-secondary)] rounded-[var(--radius-btn)] transition-all duration-200 hover:border-[var(--color-accent-gold)] hover:text-[var(--color-accent-gold)]"
            >
              {t("hero.cta2")}
              <span className="ms-2 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">→</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="font-mono text-[12px] text-[var(--color-text-muted)] hover:text-[var(--color-accent-gold)] hover:underline transition-colors duration-200"
            >
              {t("hero.cta3")}
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-wrap gap-8 pt-4 border-t border-[var(--color-border)]"
          >
            {[
              { value: t("hero.stat1val"), label: t("hero.stat1label") },
              { value: t("hero.stat2val"), label: t("hero.stat2label") },
              { value: t("hero.stat3val"), label: t("hero.stat3label") },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="font-serif text-[28px] font-light text-[var(--color-text-primary)]">
                  {stat.value}
                </span>
                <span className="font-mono text-[11px] font-normal uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Column — Developer Visual */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={loaded ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="hidden lg:flex flex-col items-center justify-center relative min-h-[500px]"
        >
          {/* BST Diagram */}
          <svg
            width="320"
            height="260"
            viewBox="0 0 320 260"
            aria-label="Binary Search Tree diagram visualization"
            className="mb-8"
          >
            <line x1="160" y1="40" x2="80" y2="100" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.3" />
            <line x1="160" y1="40" x2="240" y2="100" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.3" />
            <line x1="80" y1="100" x2="40" y2="170" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.3" />
            <line x1="80" y1="100" x2="120" y2="170" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.3" />
            <line x1="240" y1="100" x2="200" y2="170" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.3" />
            <line x1="240" y1="100" x2="280" y2="170" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.3" />
            <line x1="40" y1="170" x2="20" y2="230" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.2" />
            <line x1="40" y1="170" x2="60" y2="230" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.2" />

            <circle cx="160" cy="40" r="14" fill="var(--color-accent-gold)" opacity="0.9">
              <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" repeatCount="indefinite" />
            </circle>
            <text x="160" y="44" textAnchor="middle" fill="var(--color-bg-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="500">50</text>

            <circle cx="80" cy="100" r="14" fill="var(--color-bg-elevated)" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.6">
              <animate attributeName="opacity" values="0.4;0.7;0.4" dur="3.5s" repeatCount="indefinite" />
            </circle>
            <text x="80" y="104" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="11" fontFamily="var(--font-mono)">30</text>

            <circle cx="240" cy="100" r="14" fill="var(--color-bg-elevated)" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.6">
              <animate attributeName="opacity" values="0.5;0.8;0.5" dur="4s" repeatCount="indefinite" />
            </circle>
            <text x="240" y="104" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="11" fontFamily="var(--font-mono)">70</text>

            <circle cx="40" cy="170" r="12" fill="var(--color-bg-card)" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.4">
              <animate attributeName="opacity" values="0.3;0.5;0.3" dur="3.2s" repeatCount="indefinite" />
            </circle>
            <text x="40" y="174" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10" fontFamily="var(--font-mono)">20</text>

            <circle cx="120" cy="170" r="12" fill="var(--color-bg-card)" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.4">
              <animate attributeName="opacity" values="0.3;0.5;0.3" dur="3.8s" repeatCount="indefinite" />
            </circle>
            <text x="120" y="174" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10" fontFamily="var(--font-mono)">40</text>

            <circle cx="200" cy="170" r="12" fill="var(--color-bg-card)" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.4">
              <animate attributeName="opacity" values="0.3;0.5;0.3" dur="4.2s" repeatCount="indefinite" />
            </circle>
            <text x="200" y="174" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10" fontFamily="var(--font-mono)">60</text>

            <circle cx="280" cy="170" r="12" fill="var(--color-bg-card)" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.4">
              <animate attributeName="opacity" values="0.3;0.5;0.3" dur="3.6s" repeatCount="indefinite" />
            </circle>
            <text x="280" y="174" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10" fontFamily="var(--font-mono)">80</text>

            <circle cx="20" cy="230" r="10" fill="var(--color-bg-card)" stroke="var(--color-text-muted)" strokeWidth="0.5" opacity="0.3">
              <animate attributeName="opacity" values="0.2;0.4;0.2" dur="4.5s" repeatCount="indefinite" />
            </circle>
            <text x="20" y="234" textAnchor="middle" fill="var(--color-text-muted)" fontSize="9" fontFamily="var(--font-mono)">10</text>

            <circle cx="60" cy="230" r="10" fill="var(--color-bg-card)" stroke="var(--color-text-muted)" strokeWidth="0.5" opacity="0.3">
              <animate attributeName="opacity" values="0.2;0.4;0.2" dur="4.8s" repeatCount="indefinite" />
            </circle>
            <text x="60" y="234" textAnchor="middle" fill="var(--color-text-muted)" fontSize="9" fontFamily="var(--font-mono)">25</text>
          </svg>

          {/* Floating Card */}
          <motion.div
            className="absolute bottom-4 right-0 bg-[var(--color-bg-card)] border border-[var(--color-border-gold)] rounded-[var(--radius-card)] p-5 max-w-[260px] rtl:left-0 rtl:right-auto"
            style={{ animation: "float 6s ease-in-out infinite" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-[6px] h-[6px] rounded-full bg-[var(--color-accent-gold)]" />
              <span className="font-mono text-[10px] font-normal uppercase tracking-[0.2em] text-[var(--color-accent-gold)]">
                {t("hero.card.label")}
              </span>
            </div>
            <h3 className="font-serif text-lg font-normal text-[var(--color-text-primary)] mb-2">
              {t("hero.card.title")}
            </h3>
            <p className="font-mono text-[10px] text-[var(--color-text-muted)] tracking-wide mb-3">
              {t("hero.card.tags")}
            </p>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-[var(--color-code-blue)]">TypeScript</span>
              <span className="text-[var(--color-text-muted)]">—</span>
              <span className="font-mono text-[11px] text-[var(--color-code-green)]">React</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
