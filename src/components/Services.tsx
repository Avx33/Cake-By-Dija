"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

const services = [
  {
    title: "Wedding Cakes",
    description:
      "Des pièces montées élégantes et raffinées pour votre jour le plus précieux. Chaque détail est pensé pour sublimer votre réception.",
    image:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?q=80&w=800&auto=format&fit=crop",
    delay: 0,
  },
  {
    title: "Birthday Cakes",
    description:
      "Des créations uniques et personnalisées pour célébrer chaque anniversaire avec style et gourmandise.",
    image:
      "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?q=80&w=800&auto=format&fit=crop",
    delay: 0.1,
  },
  {
    title: "Engagement Cakes",
    description:
      "Célébrez vos fiançailles avec un gâteau aussi beau que votre histoire d'amour. Design sur mesure.",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=800&auto=format&fit=crop",
    delay: 0.2,
  },
  {
    title: "Cupcakes & Sweet Tables",
    description:
      "Des assortiments gourmands et esthétiques pour vos événements. Une explosion de saveurs et de couleurs.",
    image:
      "https://images.unsplash.com/photo-1587668178277-295251f900ce?q=80&w=800&auto=format&fit=crop",
    delay: 0.3,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Notre Savoir-Faire"
          title="Nos Créations"
          description="Chaque gâteau est une œuvre d'art, réalisée avec les meilleurs ingrédients pour émerveiller vos papilles et vos yeux."
        />

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: service.delay, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-2xl luxury-shadow-lg bg-card cursor-pointer"
            >
              <div className="relative h-64 md:h-72 overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${service.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="font-serif text-2xl md:text-3xl text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-md">
                  {service.description}
                </p>
              </div>

              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
