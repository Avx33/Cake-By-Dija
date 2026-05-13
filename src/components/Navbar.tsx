"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Accueil", href: "#hero" },
  { label: "Créations", href: "#services" },
  { label: "Services", href: "#gallery" },
  { label: "Avis Clients", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    for (const link of links) {
      const el = document.querySelector(link.href);
      if (el) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) setActiveSection(link.href);
          },
          { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
        );
        observer.observe(el);
        observers.push(observer);
      }
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const toggleDark = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    setDarkMode(next);
  };

  const isOverHero = !scrolled;

  return (
    <>
      <div className="fixed top-3 md:top-5 inset-x-0 z-50 flex justify-center px-4">
        <nav
            className={`
            w-full max-w-5xl xl:max-w-6xl
            rounded-2xl md:rounded-full
            px-4 sm:px-6 md:px-8
            transition-all duration-500 ease-out
            ${
              scrolled
                ? "bg-white/60 dark:bg-black/20 backdrop-blur-2xl border border-[#eadfd7] dark:border-white/10 shadow-sm dark:shadow-xl dark:shadow-black/30"
                : "bg-transparent border border-transparent"
            }
            ${
              scrolled
                ? ""
                : "md:bg-gradient-to-r md:from-white/5 md:to-white/[0.02] md:backdrop-blur-sm"
            }
          `}
        >
          <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
            {/* ── BRAND ── */}
            <a
              href="#hero"
              className="group flex items-center gap-2.5 md:gap-3"
            >
              <span className="relative flex items-center justify-center w-7 h-7 md:w-9 md:h-9 rounded-full bg-gradient-to-br from-rose/90 to-pink-300/90 dark:from-rose dark:to-pink-400 shadow-lg shadow-rose/20 dark:shadow-rose/30">
                <svg
                  className="w-3.5 h-3.5 md:w-5 md:h-5 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </span>
              <span
                className={`font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl tracking-wide transition-colors duration-500 ${
                      isOverHero
                        ? "text-white/90 drop-shadow-sm"
                        : "text-neutral-800 dark:text-white/90"
                }`}
              >
                Cake By{" "}
                <span
                  className={`
                    relative
                    bg-gradient-to-r from-rose via-pink-300 to-rose
                    bg-clip-text text-transparent
                    ${isOverHero ? "drop-shadow-[0_0_12px_rgba(201,151,137,0.4)]" : ""}
                  `}
                >
                  Dija
                </span>
              </span>
            </a>

            {/* ── DESKTOP LINKS ── */}
            <div className="hidden lg:flex items-center gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`
                    relative px-4 py-2 text-sm font-medium tracking-wide rounded-full
                    transition-all duration-300 group
                    ${
                      activeSection === link.href
                        ? "text-white bg-gradient-to-r from-rose to-pink-400 shadow-lg shadow-rose/20 dark:shadow-rose/30"
                        : isOverHero
                          ? "text-white/80 hover:text-white"
                          : "text-neutral-600 dark:text-white/70 hover:text-[#d9a28f] dark:hover:text-rose"
                    }
                  `}
                >
                  {link.label}
                  <span
                    className={`
                      absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 rounded-full
                      transition-all duration-300 group-hover:w-3/4
                      ${
                        activeSection === link.href
                          ? "bg-white/60"
                          : isOverHero
                            ? "bg-white/60"
                            : "bg-rose/60"
                      }
                    `}
                  />
                </a>
              ))}
            </div>

            {/* ── ACTIONS ── */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* Instagram */}
              <a
                href="https://instagram.com/_cake_by_dija"
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  hidden sm:flex items-center justify-center w-9 h-9 md:w-10 md:h-10
                  rounded-full transition-all duration-300
                  ${
                    isOverHero
                      ? "bg-white/10 backdrop-blur-sm border border-white/15 text-white/70 hover:bg-white/20 hover:text-white hover:border-white/30"
                      : "bg-white/70 dark:bg-white/5 backdrop-blur-sm border border-[#eadfd7] dark:border-white/10 text-neutral-500 dark:text-white/60 hover:text-[#d9a28f] dark:hover:text-rose hover:border-[#d9a28f]/40 dark:hover:border-rose/40 hover:scale-105"
                  }
                `}
                aria-label="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
                </svg>
              </a>

              {/* Dark mode toggle */}
              <button
                onClick={toggleDark}
                className={`
                  flex items-center justify-center w-9 h-9 md:w-10 md:h-10
                  rounded-full transition-all duration-300
                  ${
                    isOverHero
                      ? "bg-white/10 backdrop-blur-sm border border-white/15 text-white/70 hover:bg-white/20 hover:text-white hover:border-white/30"
                      : "bg-white/70 dark:bg-white/5 backdrop-blur-sm border border-[#eadfd7] dark:border-white/10 text-neutral-500 dark:text-white/60 hover:text-[#d9a28f] dark:hover:text-rose hover:border-[#d9a28f]/40 dark:hover:border-rose/40 hover:scale-105"
                  }
                `}
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </button>

              {/* WhatsApp */}
              <a
                href="https://wa.me/212679404938"
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  hidden sm:inline-flex items-center gap-1.5 md:gap-2
                  px-4 md:px-5 py-2 md:py-2.5
                  rounded-full text-white text-xs sm:text-sm font-medium
                  transition-all duration-300
                  bg-gradient-to-r from-rose to-pink-400
                  hover:from-rose/90 hover:to-pink-400/90
                  hover:scale-105
                  shadow-lg shadow-rose/25 dark:shadow-rose/30
                  hover:shadow-xl hover:shadow-rose/30 dark:hover:shadow-rose/40
                `}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span>WhatsApp</span>
              </a>

              {/* Hamburger */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className={`
                  lg:hidden flex items-center justify-center w-9 h-9 md:w-10 md:h-10
                  rounded-full transition-all duration-300
                  ${
                    isOverHero
                      ? "bg-white/10 backdrop-blur-sm border border-white/15 text-white/70 hover:bg-white/20 hover:text-white hover:border-white/30"
                      : "bg-white/70 dark:bg-white/5 backdrop-blur-sm border border-[#eadfd7] dark:border-white/10 text-neutral-500 dark:text-white/60 hover:text-[#d9a28f] dark:hover:text-rose hover:border-[#d9a28f]/40 dark:hover:border-rose/40"
                  }
                `}
                aria-label="Menu"
              >
                <motion.svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  animate={menuOpen ? "open" : "closed"}
                >
                  <motion.line
                    x1="3" y1="6" x2="21" y2="6"
                    variants={{ closed: { rotate: 0, y: 0 }, open: { rotate: 45, y: 4 } }}
                    transition={{ duration: 0.2 }}
                  />
                  <motion.line
                    x1="3" y1="12" x2="21" y2="12"
                    variants={{ closed: { opacity: 1 }, open: { opacity: 0 } }}
                    transition={{ duration: 0.15 }}
                  />
                  <motion.line
                    x1="3" y1="18" x2="21" y2="18"
                    variants={{ closed: { rotate: 0, y: 0 }, open: { rotate: -45, y: -4 } }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.svg>
              </button>
            </div>
          </div>
          </nav>
        </div>

      {/* ── MOBILE MENU ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              className="absolute top-20 md:top-24 inset-x-4 mx-auto max-w-md rounded-3xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-2xl border border-white/20 dark:border-white/10 shadow-2xl overflow-hidden"
            >
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="px-8 py-8"
              >
                <motion.p
                  variants={itemVariants}
                  className="text-xs font-semibold tracking-[0.2em] uppercase text-muted dark:text-neutral-500 mb-6"
                >
                  Navigation
                </motion.p>

                <div className="space-y-1">
                  {links.map((link) => (
                    <motion.a
                      key={link.href}
                      variants={itemVariants}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`
                        block text-base md:text-lg font-medium py-3 px-4 rounded-2xl
                        transition-all duration-200
                        ${
                          activeSection === link.href
                            ? "text-white bg-gradient-to-r from-rose to-pink-400 shadow-lg shadow-rose/20"
                            : "text-foreground/80 dark:text-white/80 hover:bg-rose/10 dark:hover:bg-white/5 hover:text-rose dark:hover:text-rose"
                        }
                      `}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </div>

                <motion.div
                  variants={itemVariants}
                  className="pt-6 mt-6 border-t border-border/50 dark:border-white/10"
                >
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase text-muted dark:text-neutral-500 mb-4">
                    Contact
                  </p>
                  <div className="space-y-3">
                    <a
                      href="https://wa.me/212679404938"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-foreground/80 dark:text-white/80 hover:bg-rose/10 dark:hover:bg-white/5 hover:text-rose dark:hover:text-rose transition-all"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white shadow-sm">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-muted dark:text-neutral-400">WhatsApp</p>
                        <p className="text-sm font-medium">+212 6 00 00 00 00</p>
                      </div>
                    </a>
                    <a
                      href="https://instagram.com/_cake_by_dija"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-foreground/80 dark:text-white/80 hover:bg-rose/10 dark:hover:bg-white/5 hover:text-rose dark:hover:text-rose transition-all"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white shadow-sm">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                          <circle cx="12" cy="12" r="5" />
                          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-muted dark:text-neutral-400">Instagram</p>
                        <p className="text-sm font-medium">@_cake_by_dija</p>
                      </div>
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
