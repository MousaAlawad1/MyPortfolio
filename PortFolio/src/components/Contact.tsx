import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { profile } from "../data/profile";
import { useLanguage } from "../context/LanguageContext";

export default function Contact() {
  const ref = useScrollReveal();
  const { t, lang } = useLanguage();

  const contactChannels = [
    {
      platform: "Telegram",
      handle: "@Mousa_Alawad",
      url: profile.telegramUrl,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21.198 2.433a2.242 2.242 0 0 0-1.022.215l-8.609 3.33c-2.068.8-4.133 1.598-5.724 2.21a405.15 405.15 0 0 1-2.849 1.09c-.42.147-.99.332-1.473.901-.728.855.075 1.644.357 1.882.397.336.838.503 1.2.642.36.138.763.273 1.198.422l.39.133c.26.09.548.188.848.296l1.178.424c.224.08.444.16.66.242.218.082.43.164.636.25l.152.064c.15.063.296.126.436.19.14.064.274.128.4.194l.126.064c.2.1.392.2.574.304.184.104.358.212.52.324l.11.076c.238.164.454.334.646.51.194.178.364.362.508.552.144.19.262.386.352.588.09.202.15.41.18.622.03.214.03.43 0 .644-.03.214-.09.424-.18.626-.09.202-.208.398-.352.588-.144.19-.314.374-.508.552-.192.176-.408.346-.646.51l-.11.076c-.162.112-.336.22-.52.324-.182.104-.374.204-.574.304l-.126.064c-.126.066-.26.13-.4.194-.14.064-.286.127-.436.19l-.152.064c-.206.086-.418.168-.636.25-.216.082-.436.162-.66.242l-1.178.424c-.3.108-.588.206-.848.296l-.39.133c-.435.149-.838.284-1.198.422-.362.139-.803.306-1.2.642-.282.238-1.085 1.027-.357 1.882.483.569 1.053.754 1.473.901.966.337 1.96.683 2.849 1.09 1.59.612 3.656 1.41 5.724 2.21l8.609 3.33c.68.263 1.418.33 2.138.194a2.242 2.242 0 0 0 1.56-1.216 2.242 2.242 0 0 0-.098-1.822l-3.33-8.609a2.242 2.242 0 0 0-.215-1.022 2.242 2.242 0 0 0-.882-.882z" />
        </svg>
      ),
    },
    {
      platform: "Instagram",
      handle: "@1Mousa_Alawad",
      url: profile.instagramUrl,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      platform: "GitHub",
      handle: "MousaAlawad1",
      url: profile.githubUrl,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" ref={ref} className="py-20 md:py-[140px] px-6 md:px-[60px]" aria-label="Contact">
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
            {t("contact.label")}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-serif text-[32px] sm:text-[42px] md:text-[52px] font-light leading-[1.1] text-[var(--color-text-primary)] mb-4"
        >
          {t("contact.headline1")}{" "}
          <em className="italic text-[var(--color-accent-pale)]">
            {t("contact.headline2")}
          </em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-sans text-[15px] font-light leading-[1.75] text-[var(--color-text-secondary)] max-w-[560px] mb-12"
        >
          {t("contact.sub")}
        </motion.p>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {contactChannels.map((channel, i) => (
            <motion.a
              key={channel.platform}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
              className="group bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 flex flex-col gap-4 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-border-gold)] hover:bg-[var(--color-hover-gold)]"
              aria-label={`Contact via ${channel.platform}`}
            >
              <div className="flex items-center gap-3">
                <div className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent-gold)] transition-colors duration-200">
                  {channel.icon}
                </div>
                <span className="font-serif text-[18px] font-normal text-[var(--color-text-primary)]">
                  {channel.platform}
                </span>
              </div>
              <span className="font-mono text-[12px] text-[var(--color-text-muted)] tracking-wide" dir="ltr">
                {channel.handle}
              </span>
              <span className="font-sans text-[12px] font-normal uppercase tracking-[0.1em] text-[var(--color-text-muted)] group-hover:text-[var(--color-accent-gold)] transition-all duration-200 flex items-center gap-1 mt-auto">
                {t("contact.open")} {channel.platform}
                <span className={`transition-transform duration-200 ${lang === "ar" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}>→</span>
              </span>
            </motion.a>
          ))}
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href={profile.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center font-sans text-[13px] font-medium uppercase tracking-[0.12em] px-7 py-3 rounded-[var(--radius-btn)] transition-all duration-200"
            style={{ backgroundColor: "var(--color-accent-gold)", color: "var(--color-bg-primary)" }}
          >
            {t("contact.telegram")} →
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center font-sans text-[13px] font-normal uppercase tracking-[0.12em] px-7 py-3 border border-[var(--color-border)] text-[var(--color-text-secondary)] rounded-[var(--radius-btn)] transition-all duration-200 hover:border-[var(--color-accent-gold)] hover:text-[var(--color-accent-gold)]"
          >
            {t("contact.viewGitHub")}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
