import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useLanguage } from "../context/LanguageContext";

const techStack = ["React", "TypeScript", "Vite", "Tailwind CSS"];

const repoUrl =
  "https://github.com/MousaAlawad1/DataStructerAndAlgorithm/tree/master/TreeVisualizerWeb";

export default function FeaturedProject() {
  const ref = useScrollReveal();
  const { t } = useLanguage();

  const features = [
    {
      title: t("featured.feat1"),
      items: [t("featured.feat1.1"), t("featured.feat1.2"), t("featured.feat1.3"), t("featured.feat1.4")],
    },
    {
      title: t("featured.feat2"),
      items: [t("featured.feat2.1"), t("featured.feat2.2"), t("featured.feat2.3")],
    },
    {
      title: t("featured.feat3"),
      items: [t("featured.feat3.1"), t("featured.feat3.2"), t("featured.feat3.3")],
    },
    {
      title: t("featured.feat4"),
      items: [t("featured.feat4.1"), t("featured.feat4.2"), t("featured.feat4.3"), t("featured.feat4.4")],
    },
    {
      title: t("featured.feat5"),
      items: [t("featured.feat5.1"), t("featured.feat5.2"), t("featured.feat5.3"), t("featured.feat5.4"), t("featured.feat5.5")],
    },
  ];

  const rotations = [
    { imbalance: t("featured.rot1"), rotation: t("featured.rot1r") },
    { imbalance: t("featured.rot2"), rotation: t("featured.rot2r") },
    { imbalance: t("featured.rot3"), rotation: t("featured.rot3r") },
    { imbalance: t("featured.rot4"), rotation: t("featured.rot4r") },
  ];

  return (
    <section
      id="featured"
      ref={ref}
      className="py-20 md:py-[140px] px-6 md:px-[60px] bg-[var(--color-bg-secondary)]"
      aria-label="Featured Project: Tree Visualizer"
    >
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
            {t("featured.label")}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-serif text-[32px] sm:text-[42px] md:text-[56px] font-light leading-[1.1] text-[var(--color-text-primary)] mb-8"
        >
          {t("featured.headline1")}{" "}
          <em className="italic text-[var(--color-accent-pale)]">
            {t("featured.headline2")}
          </em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="font-sans text-[15px] font-light leading-[1.75] text-[var(--color-text-secondary)] max-w-[720px] mb-12"
        >
          {t("featured.desc")}
        </motion.p>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-[55%_40%] gap-12 lg:gap-10 items-start">
          {/* Left: Animated Tree Visual */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 md:p-8"
          >
            <div className="flex items-center justify-center mb-6">
              <svg width="300" height="200" viewBox="0 0 300 200" aria-label="Animated Binary Search Tree visualization">
                <line x1="150" y1="30" x2="75" y2="80" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.3" />
                <line x1="150" y1="30" x2="225" y2="80" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.3" />
                <line x1="75" y1="80" x2="38" y2="135" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.25" />
                <line x1="75" y1="80" x2="112" y2="135" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.25" />
                <line x1="225" y1="80" x2="188" y2="135" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.25" />
                <line x1="225" y1="80" x2="262" y2="135" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.25" />
                <line x1="150" y1="30" x2="225" y2="80" stroke="var(--color-accent-gold)" strokeWidth="1.5" opacity="0.6">
                  <animate attributeName="opacity" values="0.2;0.8;0.2" dur="2s" repeatCount="indefinite" />
                </line>
                <line x1="225" y1="80" x2="262" y2="135" stroke="var(--color-accent-gold)" strokeWidth="1.5" opacity="0.6">
                  <animate attributeName="opacity" values="0.2;0.8;0.2" dur="2s" begin="0.5s" repeatCount="indefinite" />
                </line>
                <circle cx="150" cy="30" r="16" fill="var(--color-accent-gold)" opacity="0.9">
                  <animate attributeName="r" values="15;17;15" dur="2s" repeatCount="indefinite" />
                </circle>
                <text x="150" y="35" textAnchor="middle" fill="var(--color-bg-primary)" fontSize="12" fontFamily="var(--font-mono)" fontWeight="500">50</text>
                <circle cx="75" cy="80" r="14" fill="var(--color-bg-elevated)" stroke="var(--color-text-muted)" strokeWidth="1" opacity="0.5" />
                <text x="75" y="85" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="11" fontFamily="var(--font-mono)">30</text>
                <circle cx="225" cy="80" r="14" fill="var(--color-accent-gold)" opacity="0.5">
                  <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2s" begin="0.3s" repeatCount="indefinite" />
                </circle>
                <text x="225" y="85" textAnchor="middle" fill="var(--color-bg-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="500">70</text>
                <circle cx="38" cy="135" r="12" fill="var(--color-bg-card)" stroke="var(--color-text-muted)" strokeWidth="0.5" opacity="0.35" />
                <text x="38" y="139" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10" fontFamily="var(--font-mono)">20</text>
                <circle cx="112" cy="135" r="12" fill="var(--color-bg-card)" stroke="var(--color-text-muted)" strokeWidth="0.5" opacity="0.35" />
                <text x="112" y="139" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10" fontFamily="var(--font-mono)">40</text>
                <circle cx="188" cy="135" r="12" fill="var(--color-bg-card)" stroke="var(--color-text-muted)" strokeWidth="0.5" opacity="0.35" />
                <text x="188" y="139" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10" fontFamily="var(--font-mono)">60</text>
                <circle cx="262" cy="135" r="12" fill="var(--color-accent-gold)" opacity="0.4">
                  <animate attributeName="opacity" values="0.2;0.6;0.2" dur="2s" begin="0.8s" repeatCount="indefinite" />
                </circle>
                <text x="262" y="139" textAnchor="middle" fill="var(--color-bg-primary)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="500">80</text>
              </svg>
            </div>

            {/* Operation Log */}
            <div className="bg-[var(--color-bg-primary)] rounded-[var(--radius-card)] p-4 font-mono text-[11px] leading-relaxed" dir="ltr">
              <div className="text-[var(--color-code-green)]">
                <span className="text-[var(--color-text-muted)]">{'>'}</span> insert(50)
                <span className="text-[var(--color-text-muted)]"> — root node created</span>
              </div>
              <div className="text-[var(--color-code-blue)]">
                <span className="text-[var(--color-text-muted)]">{'>'}</span> insert(30)
                <span className="text-[var(--color-text-muted)]"> — left child of 50</span>
              </div>
              <div className="text-[var(--color-code-blue)]">
                <span className="text-[var(--color-text-muted)]">{'>'}</span> insert(70)
                <span className="text-[var(--color-text-muted)]"> — right child of 50</span>
              </div>
              <div className="text-[var(--color-code-orange)]">
                <span className="text-[var(--color-text-muted)]">{'>'}</span> inorder()
                <span className="text-[var(--color-text-muted)]"> — [20, 30, 40, 50, 60, 70, 80]</span>
              </div>
              <div className="text-[var(--color-code-purple)]">
                <span className="text-[var(--color-text-muted)]">{'>'}</span> search(80)
                <span className="text-[var(--color-text-muted)]"> — found at depth 2</span>
              </div>
              <div className="text-[var(--color-accent-gold)] opacity-60">
                <span className="animate-pulse">▊</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Feature Cards */}
          <div className="flex flex-col gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-5 hover:border-[var(--color-border-gold)] transition-colors duration-200"
              >
                <h3 className="font-serif text-[18px] font-normal text-[var(--color-text-primary)] mb-3">
                  {feature.title}
                </h3>
                <ul className="space-y-1.5">
                  {feature.items.map((item) => (
                    <li key={item} className="font-sans text-[13px] font-light text-[var(--color-text-secondary)] flex items-start gap-2">
                      <span className="text-[var(--color-accent-gold)] mt-[2px]">·</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* AVL Rotations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-5"
            >
              <h3 className="font-serif text-[18px] font-normal text-[var(--color-text-primary)] mb-3">
                {t("featured.rotation")}
              </h3>
              <div className="space-y-2">
                {rotations.map((r) => (
                  <div key={r.imbalance} className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[var(--color-text-muted)]">{r.imbalance}</span>
                    <span className="text-[var(--color-accent-gold)]">→ {r.rotation}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="flex flex-wrap gap-2"
            >
              {techStack.map((tech) => (
                <span key={tech} className="font-mono text-[11px] font-normal uppercase tracking-[0.15em] px-3 py-1.5 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-btn)] text-[var(--color-text-secondary)]">
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center font-sans text-[13px] font-medium uppercase tracking-[0.12em] px-6 py-2.5 rounded-[var(--radius-btn)] transition-all duration-200"
                style={{ backgroundColor: "var(--color-accent-gold)", color: "var(--color-bg-primary)" }}
              >
                {t("featured.cta1")}
              </a>
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center font-sans text-[13px] font-normal uppercase tracking-[0.12em] px-6 py-2.5 border border-[var(--color-border)] text-[var(--color-text-secondary)] rounded-[var(--radius-btn)] transition-all duration-200 hover:border-[var(--color-accent-gold)] hover:text-[var(--color-accent-gold)]"
              >
                {t("featured.cta2")} →
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
