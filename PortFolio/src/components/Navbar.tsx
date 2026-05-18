import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "../data/profile";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLabels = [
    { href: "#about", label: t("nav.about") },
    { href: "#projects", label: t("nav.projects") },
    { href: "#skills", label: t("nav.skills") },
    { href: "#process", label: t("nav.process") },
    { href: "#github", label: t("nav.github") },
    { href: "#contact", label: t("nav.contact") },
  ];

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-[9000] h-[72px]"
        style={{
          backgroundColor: scrolled ? "rgba(10, 10, 10, 0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled ? "1px solid var(--color-border)" : "1px solid transparent",
          transition: "background-color 0.3s ease, backdrop-filter 0.3s ease, border-color 0.3s ease",
        }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="mx-auto flex h-full items-center justify-between px-6 md:px-[60px]" style={{ maxWidth: "var(--content-max-width)" }}>
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick("#hero"); }}
            className="font-mono text-sm uppercase tracking-[0.28em] text-[var(--color-accent-gold)] hover:text-[var(--color-accent-pale)] transition-colors duration-200"
            aria-label="Mousa Alawad - Home"
          >
            MOUSA ALAWAD
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLabels.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="relative font-sans text-[13px] font-normal uppercase tracking-[0.12em] transition-colors duration-200 group"
                style={{
                  color: activeSection === link.href.slice(1)
                    ? "var(--color-accent-gold)"
                    : "var(--color-text-muted)",
                }}
                aria-current={activeSection === link.href.slice(1) ? "page" : undefined}
              >
                <span className="relative z-10">{link.label}</span>
                <span
                  className="absolute bottom-[-2px] left-0 h-[1px] bg-[var(--color-accent-gold)] transition-all duration-200"
                  style={{
                    width: activeSection === link.href.slice(1) ? "100%" : "0%",
                  }}
                />
                <span
                  className="absolute bottom-[-2px] left-0 h-[1px] bg-[var(--color-accent-gold)] w-0 group-hover:w-full transition-all duration-200"
                />
              </a>
            ))}
          </div>

          {/* CTA + Toggles + Hamburger */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center justify-center w-9 h-9 rounded-[var(--radius-btn)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-accent-gold)] hover:border-[var(--color-border-gold)] transition-all duration-200"
              aria-label={lang === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"}
              title={lang === "en" ? "العربية" : "English"}
            >
              <span className="font-mono text-[11px] font-medium tracking-wide">
                {lang === "en" ? "ع" : "EN"}
              </span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center w-9 h-9 rounded-[var(--radius-btn)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-accent-gold)] hover:border-[var(--color-border-gold)] transition-all duration-200"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-[16px] leading-none"
                >
                  {theme === "dark" ? "☀" : "☾"}
                </motion.span>
              </AnimatePresence>
            </button>

            {/* GitHub CTA */}
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center font-sans text-[13px] font-normal uppercase tracking-[0.12em] px-5 py-2 border border-[var(--color-accent-gold)] text-[var(--color-accent-gold)] rounded-[var(--radius-btn)] transition-all duration-200 hover:bg-[var(--color-hover-gold)]"
            >
              {t("nav.viewGitHub")}
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col items-center justify-center w-10 h-10 gap-[5px] text-[var(--color-text-primary)]"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <span
                className="block h-[1.5px] w-5 bg-current transition-all duration-200"
                style={{
                  transform: mobileOpen ? "rotate(45deg) translate(2px, 2px)" : "none",
                }}
              />
              <span
                className="block h-[1.5px] w-5 bg-current transition-all duration-200"
                style={{
                  opacity: mobileOpen ? 0 : 1,
                }}
              />
              <span
                className="block h-[1.5px] w-5 bg-current transition-all duration-200"
                style={{
                  transform: mobileOpen ? "rotate(-45deg) translate(2px, -2px)" : "none",
                }}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[8999] bg-black/60 lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: lang === "ar" ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: lang === "ar" ? "-100%" : "100%" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={`fixed top-0 ${lang === "ar" ? "left-0" : "right-0"} bottom-0 z-[9001] w-[280px] bg-[var(--color-bg-secondary)] border-l border-[var(--color-border)] lg:hidden flex flex-col`}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="pt-20 px-8 flex flex-col gap-6">
                {navLabels.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: lang === "ar" ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.2 }}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="font-sans text-[13px] font-normal uppercase tracking-[0.12em] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-gold)] transition-colors duration-200 py-2"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <div className="pt-4 border-t border-[var(--color-border)] flex items-center gap-3">
                  {/* Mobile toggles */}
                  <button
                    onClick={toggleLang}
                    className="flex items-center justify-center w-9 h-9 rounded-[var(--radius-btn)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-accent-gold)] transition-all duration-200"
                    aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
                  >
                    <span className="font-mono text-[11px] font-medium">{lang === "en" ? "ع" : "EN"}</span>
                  </button>
                  <button
                    onClick={toggleTheme}
                    className="flex items-center justify-center w-9 h-9 rounded-[var(--radius-btn)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-accent-gold)] transition-all duration-200"
                    aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                  >
                    <span className="text-[16px]">{theme === "dark" ? "☀" : "☾"}</span>
                  </button>
                </div>
                <div className="pt-2">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center font-sans text-[13px] font-normal uppercase tracking-[0.12em] px-5 py-2 border border-[var(--color-accent-gold)] text-[var(--color-accent-gold)] rounded-[var(--radius-btn)]"
                  >
                    {t("nav.viewGitHub")}
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
