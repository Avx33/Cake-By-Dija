"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    eventDate: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", phone: "", eventDate: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Parlons de votre projet"
          title="Contactez-nous"
          description="Racontez-nous votre vision, nous la transformerons en une création unique et mémorable."
        />

        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-start max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
                >
                  Nom complet
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-3.5 rounded-xl bg-white/80 dark:bg-card border border-[#D8C7BE] dark:border-neutral-700 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 outline-none transition-all duration-300 text-neutral-800 dark:text-neutral-200 placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
                >
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-3.5 rounded-xl bg-white/80 dark:bg-card border border-[#D8C7BE] dark:border-neutral-700 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 outline-none transition-all duration-300 text-neutral-800 dark:text-neutral-200 placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
                  placeholder="Votre numéro"
                />
              </div>

              <div>
                <label
                  htmlFor="eventDate"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
                >
                  Date de l&apos;événement
                </label>
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  className="w-full px-5 py-3.5 rounded-xl bg-white/80 dark:bg-card border border-[#D8C7BE] dark:border-neutral-700 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 outline-none transition-all duration-300 text-neutral-800 dark:text-neutral-200"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-5 py-3.5 rounded-xl bg-white/80 dark:bg-card border border-[#D8C7BE] dark:border-neutral-700 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 outline-none transition-all duration-300 text-neutral-800 dark:text-neutral-200 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 resize-none"
                  placeholder="Décrivez votre projet..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-xl bg-primary text-white font-semibold text-sm tracking-wide hover:bg-primary-dark transition-all duration-300 shadow-lg shadow-primary/25"
              >
                {submitted ? "Message envoyé !" : "Envoyer"}
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="space-y-8"
          >
            <div className="p-8 md:p-10 rounded-2xl bg-white/70 dark:bg-card border border-[#E7D9D1] dark:border-neutral-700/50 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
              <h3 className="font-serif text-2xl text-neutral-900 dark:text-neutral-200 mb-6">
                Nos coordonnées
              </h3>

              <div className="space-y-5">
                <a
                  href="https://wa.me/212679404938"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">WhatsApp</p>
                    <p className="text-neutral-800 dark:text-neutral-200 font-medium group-hover:text-primary dark:group-hover:text-rose transition-colors">
                      +212 6 79 40 49 38
                    </p>
                  </div>
                </a>

                <a
                  href="https://instagram.com/_cake_by_dija"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-pink-50 dark:bg-pink-900/20 text-pink-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="5" />
                      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">Instagram</p>
                    <p className="text-neutral-800 dark:text-neutral-200 font-medium group-hover:text-primary dark:group-hover:text-rose transition-colors">
                      @_cake_by_dija
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="p-8 md:p-10 rounded-3xl bg-white/75 dark:bg-card backdrop-blur-md border border-[#E7D9D1] dark:border-neutral-700/50 shadow-[0_10px_30px_rgba(0,0,0,0.05)] overflow-hidden">
              <h3 className="font-serif text-2xl text-neutral-900 dark:text-neutral-200 mb-3">
                Nous rendre visite
              </h3>
              <div className="flex items-center gap-2 mb-5">
                <svg className="w-4 h-4 text-rose shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="text-neutral-700 dark:text-neutral-300 text-sm font-medium">
                  Agadir, Maroc
                </p>
              </div>
              <a
                href="https://maps.app.goo.gl/DUr8maAgYvHbmVZYA"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl overflow-hidden h-52 group relative"
              >
                <div className="w-full h-full bg-nude dark:bg-neutral-800 relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106943.47859998265!2d-9.598148!3d30.427753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdb3b6f4980b1b5d%3A0xd1f3e2b6b5c0a0!2sAgadir!5e0!3m2!1sfr!2sma!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Agadir map"
                    className="opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex justify-center pb-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  <span className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/90 backdrop-blur-md text-neutral-800 text-xs font-semibold shadow-lg">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    Voir sur Google Maps
                  </span>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
