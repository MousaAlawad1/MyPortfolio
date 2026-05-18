import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useLanguage } from "../context/LanguageContext";

export default function Process() {
  const ref = useScrollReveal();
  const { t, lang } = useLanguage();

  const steps = [
    { number: "01", title: t("process.step1"), description: t("process.step1d") },
    { number: "02", title: t("process.step2"), description: t("process.step2d") },
    { number: "03", title: t("process.step3"), description: t("process.step3d") },
    { number: "04", title: t("process.step4"), description: t("process.step4d") },
  ];

  return (
    <section id="process" ref={ref} className="py-20 md:py-[140px] px-6 md:px-[60px]" aria-label="Engineering Process">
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
            {t("process.label")}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-serif text-[32px] sm:text-[42px] md:text-[52px] font-light leading-[1.1] text-[var(--color-text-primary)] mb-16"
        >
          {t("process.headline")}
        </motion.h2>

        <div className="flex flex-col gap-0">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
              className="group relative grid md:grid-cols-[100px_1fr_auto] gap-4 md:gap-8 items-center py-8 md:py-10 px-4 md:px-8 border-b border-[var(--color-border)] transition-all duration-200 hover:bg-[var(--color-hover-gold)] cursor-default"
            >
              <div className={`absolute ${lang === "ar" ? "right-0" : "left-0"} top-0 bottom-0 w-[3px] bg-[var(--color-accent-gold)] opacity-0 group-hover:opacity-100 transition-opacity duration-200`} />
              <span className="font-serif text-[40px] md:text-[48px] font-light text-[var(--color-text-muted)] group-hover:text-[var(--color-accent-gold)] transition-colors duration-200">
                {step.number}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-[24px] md:text-[28px] font-normal text-[var(--color-text-primary)]">
                  {step.title}
                </h3>
                <p className="font-sans text-[14px] font-light text-[var(--color-text-secondary)] leading-[1.75] max-w-[520px]">
                  {step.description}
                </p>
              </div>
              <span className={`hidden md:block font-sans text-[var(--color-text-muted)] group-hover:text-[var(--color-accent-gold)] transition-all duration-200 text-lg ${lang === "ar" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}>
                →
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
