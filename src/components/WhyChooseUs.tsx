"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

const reasons = [
  {
    title: "Design personnalisé",
    description:
      "Chaque création est unique, conçue sur mesure pour refléter votre personnalité et l'esprit de votre événement.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: "Ingrédients premium",
    description:
      "Nous sélectionnons les meilleurs ingrédients : beurre AOP, chocolat belge, vanille de Madagascar, fruits frais de saison.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
    ),
  },
  {
    title: "Livraison rapide",
    description:
      "Nous livrons vos créations avec soin dans toute la région, en respectant les délais et la fraîcheur de nos produits.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Création artisanale",
    description:
      "Chaque gâteau est fabriqué à la main dans notre atelier, avec passion et un souci du détail incomparable.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <line x1="10" y1="9" x2="8" y2="9" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Pourquoi Nous Choisir"
          title="L'excellence artisanale"
          description="Chez Cake By Dija, chaque création raconte une histoire. La vôtre."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {reasons.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="group relative p-8 md:p-10 rounded-2xl bg-card border border-border/50 dark:border-neutral-800 hover:border-primary/20 luxury-shadow hover:luxury-shadow-lg transition-all duration-500"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <div className="w-7 h-7 md:w-8 md:h-8">
                  {item.icon}
                </div>
              </div>

              <h3 className="font-serif text-xl md:text-2xl text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted dark:text-neutral-400 text-sm md:text-base leading-relaxed">
                {item.description}
              </p>

              <div className="absolute bottom-0 left-8 right-8 h-0.5 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
