"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-16 lg:mb-20 perspective-1000 ${align === "center" ? "text-center" : "text-left"}`}
    >
      {label && (
        <motion.div
          initial={{ opacity: 0, y: 10, translateZ: -20 }}
          whileInView={{ opacity: 1, y: 0, translateZ: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6 justify-center lg:justify-start"
          style={{ transformStyle: "preserve-3d" }}
        >
          {align === "left" && <div className="w-12 h-px bg-accent" />}
          <span className="text-accent text-[10px] font-bold tracking-[0.3em] uppercase">
            {label}
          </span>
          {align === "center" && <div className="w-12 h-px bg-accent" />}
        </motion.div>
      )}
      
      <div className="overflow-hidden preserve-3d">
        <motion.h2
          initial={{ opacity: 0, y: 40, rotateX: 45 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-[1.1]"
        >
          {title}
        </motion.h2>
      </div>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20, translateZ: -10 }}
          whileInView={{ opacity: 1, y: 0, translateZ: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={`mt-8 text-muted-light text-base lg:text-lg leading-relaxed font-light ${
            align === "center" ? "max-w-2xl mx-auto" : "max-w-xl"
          }`}
        >
          {description}
        </motion.p>
      )}

      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className={`mt-10 h-px bg-linear-to-r from-transparent via-accent/30 to-transparent w-full origin-center ${
          align === "center" ? "" : "lg:w-32 lg:origin-left"
        }`}
      />
    </div>
  );
}
