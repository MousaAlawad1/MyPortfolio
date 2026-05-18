import { profile } from "../data/profile";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const footerProjects = [
    { label: t("footer.treeVis"), href: "https://github.com/MousaAlawad1/DataStructerAndAlgorithm/tree/master/TreeVisualizerWeb" },
    { label: "DataStructerAndAlgorithm", href: "https://github.com/MousaAlawad1/DataStructerAndAlgorithm" },
    { label: t("footer.aiRepo"), href: "https://github.com/MousaAlawad1/Ai" },
    { label: t("footer.advProg"), href: "https://github.com/MousaAlawad1/Advenaced-Programing-2" },
  ];

  const footerSocial = [
    { label: "Telegram", href: profile.telegramUrl },
    { label: "Instagram", href: profile.instagramUrl },
    { label: "GitHub", href: profile.githubUrl },
  ];

  const navLabels = [
    { label: t("nav.about"), href: "#about" },
    { label: t("nav.projects"), href: "#projects" },
    { label: t("nav.skills"), href: "#skills" },
    { label: t("nav.process"), href: "#process" },
    { label: t("nav.contact"), href: "#contact" },
  ];

  return (
    <footer className="px-6 md:px-[60px] pt-16 pb-8 border-t border-[var(--color-border)]" role="contentinfo">
      <div className="mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 mb-16" style={{ maxWidth: "var(--content-max-width)" }}>
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <h3 className="font-mono text-sm font-normal uppercase tracking-[0.28em] text-[var(--color-accent-gold)] mb-3">
            MOUSA ALAWAD
          </h3>
          <p className="font-sans text-[13px] font-light text-[var(--color-text-secondary)] mb-2">
            {profile.title}
          </p>
          <p className="font-sans text-[12px] font-light text-[var(--color-text-muted)] leading-relaxed">
            {t("footer.tagline")}
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-mono text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-4">
            {t("footer.nav")}
          </h4>
          <ul className="space-y-2.5">
            {navLabels.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="font-sans text-[13px] font-light text-[var(--color-text-secondary)] hover:text-[var(--color-accent-gold)] transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Projects */}
        <div>
          <h4 className="font-mono text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-4">
            {t("footer.projects")}
          </h4>
          <ul className="space-y-2.5">
            {footerProjects.map((project) => (
              <li key={project.label}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[13px] font-light text-[var(--color-text-secondary)] hover:text-[var(--color-accent-gold)] transition-colors duration-200"
                >
                  {project.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-mono text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-4">
            {t("footer.social")}
          </h4>
          <ul className="space-y-2.5">
            {footerSocial.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[13px] font-light text-[var(--color-text-secondary)] hover:text-[var(--color-accent-gold)] transition-colors duration-200"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto pt-6 border-t border-[var(--color-border)]" style={{ maxWidth: "var(--content-max-width)" }}>
        <p className="font-mono text-[11px] font-normal text-[var(--color-text-muted)] tracking-wide text-center md:text-left">
          {t("footer.copyright")}
        </p>
      </div>
    </footer>
  );
}
