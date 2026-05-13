"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionTitle({
  subtitle,
  title,
  description,
  centered = true,
  light = false,
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`max-w-2xl ${centered ? "mx-auto text-center" : ""} mb-14 md:mb-18`}
    >
      {subtitle && (
        <span
          className={`inline-block text-xs font-semibold tracking-[0.25em] uppercase mb-4 ${
            light ? "text-white/70" : "text-primary"
          }`}
        >
          {subtitle}
        </span>
      )}
      <h2
        className={`font-serif text-4xl md:text-5xl lg:text-6xl leading-tight ${
          light ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base md:text-lg leading-relaxed ${
            light ? "text-white/60" : "text-neutral-600 dark:text-neutral-400"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
