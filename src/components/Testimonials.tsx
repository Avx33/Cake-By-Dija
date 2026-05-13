"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./SectionTitle";

const testimonials = [
  {
    name: "Sarah & Mehdi",
    text: "Un gâteau de mariage à couper le souffle ! Tout le monde a adoré le design et le goût était divin. Merci pour cette œuvre d'art comestible.",
    rating: 5,
    event: "Gâteau de Mariage",
    avatar: "SM",
  },
  {
    name: "Fatima Zohra",
    text: "Le gâteau d'anniversaire de ma fille était magnifique et délicieux. Les finitions sont impeccables, on voit le savoir-faire artisanal.",
    rating: 5,
    event: "Gâteau d'Anniversaire",
    avatar: "FZ",
  },
  {
    name: "Omar & Leila",
    text: "Nous avons commandé un gâteau pour nos fiançailles et le résultat a dépassé toutes nos attentes. Un travail d'une précision incroyable.",
    rating: 5,
    event: "Gâteau de Fiançailles",
    avatar: "OL",
  },
  {
    name: "Nadia",
    text: "La sweet table était digne d'un conte de fées. Mes invités n'arrêtaient pas de prendre des photos. Merci pour ce moment magique !",
    rating: 5,
    event: "Sweet Table",
    avatar: "NA",
  },
  {
    name: "Hicham",
    text: "Cake By Dija a réalisé le gâteau pour l'anniversaire de mon épouse. Un sans-faute : design élégant, saveur exquise, livraison parfaite.",
    rating: 5,
    event: "Gâteau d'Anniversaire",
    avatar: "HI",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -200 : 200, opacity: 0 }),
  };

  const t = testimonials[current];

  return (
    <section id="testimonials" className="relative py-24 md:py-32 px-6 bg-cream">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Avis Clients"
          title="Ce qu'ils disent"
          description="La satisfaction de nos clients est notre plus belle récompense."
        />

        <div className="max-w-3xl mx-auto relative min-h-[320px] md:min-h-[280px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="text-center px-4"
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center font-serif text-xl font-bold">
                  {t.avatar}
                </div>
              </div>

              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-gold"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>

              <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl text-foreground leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              <div className="space-y-1">
                <p className="font-semibold text-foreground dark:text-neutral-200">{t.name}</p>
                <p className="text-sm text-muted dark:text-neutral-400">{t.event}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`transition-all duration-500 rounded-full ${
                  i === current
                    ? "w-8 h-2.5 bg-primary"
                    : "w-2.5 h-2.5 bg-border hover:bg-primary/40"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
