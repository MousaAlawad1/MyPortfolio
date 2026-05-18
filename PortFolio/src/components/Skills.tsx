import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { skillCategories } from "../data/skills";
import { useLanguage } from "../context/LanguageContext";

const categoryTranslations: Record<string, string> = {
  "Frontend": "skills.frontend",
  "Backend": "skills.backend",
  "Algorithms & CS": "skills.algo",
  "Tooling": "skills.tooling",
  "AI / Learning": "skills.ai",
};

export default function Skills() {
  const ref = useScrollReveal();
  const { t } = useLanguage();

  return (
    <section id="skills" ref={ref} className="py-20 md:py-[140px] px-6 md:px-[60px] bg-[var(--color-bg-secondary)]" aria-label="Technical Skills">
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
            {t("skills.label")}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-serif text-[32px] sm:text-[42px] md:text-[52px] font-light leading-[1.1] text-[var(--color-text-primary)] mb-12"
        >
          {t("skills.headline")}
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, ci) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 + ci * 0.08 }}
              className="flex flex-col gap-4"
            >
              <h3 className="font-serif text-[22px] font-normal text-[var(--color-text-primary)]">
                {t(categoryTranslations[category.title] || category.title)}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill, si) => (
                  <motion.span
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.2 + ci * 0.08 + si * 0.04 }}
                    className={`font-mono text-[11px] font-normal uppercase tracking-[0.15em] px-3 py-1.5 rounded-[var(--radius-btn)] border transition-colors duration-200 ${
                      skill.level === "confirmed"
                        ? "bg-[var(--color-bg-card)] border-[var(--color-border)] text-[var(--color-text-secondary)]"
                        : "bg-[var(--color-bg-card)] border-[var(--color-border)] text-[var(--color-text-muted)] opacity-60"
                    }`}
                  >
                    {skill.name}
                    {skill.level === "exploring" && <span className="ml-1 text-[var(--color-accent-gold)] opacity-80">·</span>}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
