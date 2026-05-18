import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useLanguage } from "../context/LanguageContext";

export default function About() {
  const ref = useScrollReveal();
  const { t } = useLanguage();

  const profileFacts = [
    { label: t("about.fact.name"), value: t("about.fact.nameVal") },
    { label: t("about.fact.role"), value: t("about.fact.roleVal") },
    { label: t("about.fact.specialty"), value: t("about.fact.specialtyVal") },
    { label: t("about.fact.github"), value: "MousaAlawad1" },
    { label: t("about.fact.focus"), value: t("about.fact.focusVal") },
    { label: t("about.fact.status"), value: t("about.fact.statusVal") },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 md:py-[140px] px-6 md:px-[60px]"
      aria-label="About Mousa Alawad"
    >
      <div
        className="mx-auto grid lg:grid-cols-[60%_35%] gap-12 lg:gap-16 items-start"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        {/* Left — Editorial Text */}
        <div className="flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-4"
          >
            <div className="h-[1px] w-[40px] bg-[var(--color-accent-gold)]" />
            <span className="font-mono text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--color-accent-gold)]">
              {t("about.label")}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-serif text-[32px] sm:text-[42px] md:text-[52px] font-light leading-[1.1] text-[var(--color-text-primary)]"
          >
            {t("about.headline")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-sans text-[15px] font-light leading-[1.75] text-[var(--color-text-secondary)]"
          >
            {t("about.p1")}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="font-sans text-[15px] font-light leading-[1.75] text-[var(--color-text-secondary)]"
          >
            {t("about.p2")}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="font-mono text-[12px] text-[var(--color-accent-gold)] tracking-wide"
          >
            {t("about.tagline")}
          </motion.p>
        </div>

        {/* Right — Profile Facts Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-[var(--color-bg-card)] border-l-[3px] border-[var(--color-accent-gold)] rounded-[var(--radius-card)] p-6 lg:mt-16 rtl:border-l-0 rtl:border-r-[3px]"
        >
          {profileFacts.map((fact, i) => (
            <div
              key={fact.label}
              className={`flex items-center justify-between py-3 ${
                i < profileFacts.length - 1 ? "border-b border-[var(--color-border-subtle)]" : ""
              }`}
            >
              <span className="font-mono text-[11px] font-normal uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
                {fact.label}
              </span>
              <span className="font-sans text-[14px] font-normal text-[var(--color-text-primary)]">
                {fact.value}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
