"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#f8f1eb] dark:bg-black text-neutral-700 dark:text-neutral-300 border-t border-[#eadfd7] dark:border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-3 gap-12 md:gap-16"
        >
          <div>
            <a
              href="#hero"
              className="font-serif text-3xl text-neutral-800 dark:text-white"
            >
              Cake By<span className="text-[#c98f7b] dark:text-rose"> Dija</span>
            </a>
            <p className="mt-4 text-neutral-500 dark:text-neutral-500 text-sm leading-relaxed max-w-xs">
              Créations gourmandes pour vos moments uniques. Pâtisserie artisanale de luxe à Agadir.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg text-neutral-800 dark:text-white mb-5">Navigation</h4>
            <ul className="space-y-3">
              {[
                { label: "Accueil", href: "#hero" },
                { label: "Créations", href: "#services" },
                { label: "Services", href: "#gallery" },
                { label: "Avis Clients", href: "#testimonials" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-neutral-500 dark:text-neutral-400 hover:text-[#c98f7b] dark:hover:text-rose transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-neutral-800 dark:text-white mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-neutral-500 dark:text-neutral-400">
              <li>
                <a
                  href="https://wa.me/212679404938"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c98f7b] dark:hover:text-rose transition-colors"
                >
                  WhatsApp: +212 6 79 40 49 38
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/_cake_by_dija"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c98f7b] dark:hover:text-rose transition-colors"
                >
                  Instagram: @_cake_by_dija
                </a>
              </li>
              <li className="text-neutral-500 dark:text-neutral-400">Agadir, Maroc</li>
            </ul>

            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://instagram.com/_cake_by_dija"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#eadfd7] dark:border-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-500 hover:text-[#c98f7b] hover:border-[#c98f7b] dark:hover:text-rose dark:hover:border-rose transition-all duration-300"
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://wa.me/212679404938"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#eadfd7] dark:border-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-500 hover:text-[#c98f7b] hover:border-[#c98f7b] dark:hover:text-rose dark:hover:border-rose transition-all duration-300"
                aria-label="WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>

        <div className="h-px bg-gradient-to-r from-transparent via-[#eadfd7] dark:via-neutral-800 to-transparent my-10" />

        <p className="text-center text-neutral-400 dark:text-neutral-600 text-xs tracking-wide">
          &copy; {year} Cake By Dija. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
