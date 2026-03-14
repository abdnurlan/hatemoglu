"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  label: string;
  duration?: number;
}

export default function AnimatedCounter({
  value,
  suffix = "",
  label,
  duration = 2,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isInView, value, duration]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, rotateX: 45, translateZ: -20 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, translateZ: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="text-center perspective-1200 preserve-3d"
    >
      <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight preserve-3d">
        <span className="inline-block" style={{ transform: "translateZ(30px)" }}>{count}</span>
        <span className="text-accent inline-block" style={{ transform: "translateZ(40px)" }}>{suffix}</span>
      </div>
      <p className="mt-3 text-muted-light text-[10px] uppercase tracking-[0.3em] font-bold" style={{ transform: "translateZ(10px)" }}>{label}</p>
    </motion.div>
  );
}
