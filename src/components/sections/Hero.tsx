"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import MouseTilt from "@/components/ui/MouseTilt";
import MagneticButton from "@/components/ui/MagneticButton";
import { stats } from "@/lib/data";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Scroll effects
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.15]);

  // Mouse tilt effect
  const x = useMotionValue(0);
  const yMotion = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(yMotion);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    
    // Update tilt values
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    yMotion.set(yPct);

    // Update spotlight position
    const spotlight = containerRef.current.querySelector('.spotlight') as HTMLElement;
    if (spotlight) {
      spotlight.style.background = `radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(200, 16, 46, 0.06), transparent 80%)`;
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    yMotion.set(0);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative h-screen min-h-175 flex items-center overflow-hidden perspective-1200"
    >
      {/* Spotlight Effect */}
      <div className="spotlight absolute inset-0 z-[1] pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100" 
        style={{ 
          background: `radial-gradient(600px circle at 50% 50%, rgba(200, 16, 46, 0.06), transparent 80%)`
        }}
      />
      <div className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,10,10,0.4)_100%)]" />

      {/* Background Image with parallax */}
      <motion.div style={{ scale }} className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-linear-to-r from-background/90 via-background/40 to-transparent" />
      </motion.div>

      {/* Decorative grid overlay */}
      <div className="absolute inset-0 z-[1] opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
        backgroundSize: "80px 80px"
      }} />

      {/* Content */}
      <motion.div 
        style={{ y, opacity, rotateX, rotateY, transformStyle: "preserve-3d" }} 
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full"
      >
        <div className="max-w-3xl" style={{ transform: "translateZ(50px)" }}>
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-4 mb-10"
          >
            <div className="w-16 h-px bg-accent" />
            <span className="text-accent text-xs font-semibold tracking-[0.25em] uppercase">
              Premium Tikinti & Memarlıq
            </span>
          </motion.div>

          {/* Headline */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 120 }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-foreground leading-[0.9] tracking-tight"
            >
              Mükəmməlliyin
            </motion.h1>
          </div>
          <div className="overflow-hidden mt-1">
            <motion.h1
              initial={{ y: 120 }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight"
            >
              <span className="text-gradient">Memarlığı</span>
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-10 text-muted-light text-lg md:text-xl max-w-lg leading-relaxed font-light"
          >
            Premium tikinti, memarlıq və dizayn həlləri ilə gələcəyin
            məkanlarını bu gün inşa edirik.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-12 flex flex-wrap gap-5"
          >
            <MagneticButton>
              <Link
                href="/projects"
                className="group relative flex items-center gap-3 px-9 py-4.5 bg-accent hover:bg-accent-dark text-white text-sm font-semibold tracking-wide transition-all duration-300 overflow-hidden depth-shadow"
              >
                <span className="relative z-10">Layihələrə Baxın</span>
                <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </MagneticButton>
            
            <MagneticButton>
              <Link
                href="/#contact"
                className="group flex items-center gap-3 px-9 py-4.5 border border-white/15 text-foreground text-sm font-semibold tracking-wide hover:border-white/30 hover:bg-white/5 transition-all duration-300 depth-shadow"
              >
                Bizimlə Əlaqə
                <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating Stats Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="absolute bottom-20 right-8 xl:right-16 hidden lg:block z-10"
      >
        <MouseTilt intensity={8}>
          <div className="glass rounded-xl p-7 grid grid-cols-2 gap-x-10 gap-y-6 w-80 preserve-3d" style={{ transform: "translateZ(40px)" }}>
            {stats.map((stat, i) => (
              <div key={i} className="text-center preserve-3d" style={{ transform: "translateZ(20px)" }}>
                <div className="text-2xl font-bold text-foreground tabular-nums">
                  {stat.value}
                  <span className="text-accent">{stat.suffix}</span>
                </div>
                <p className="text-[11px] text-muted mt-1 tracking-wide uppercase font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </MouseTilt>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-muted text-[10px] tracking-[0.3em] uppercase font-medium">
          Aşağı sürüşdürün
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-accent" />
        </motion.div>
      </motion.div>

      {/* Side vertical text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-10 hidden xl:flex flex-col items-center gap-4"
      >
        <MouseTilt intensity={2} className="flex flex-col items-center gap-4">
          <div className="w-px h-16 bg-white/10" />
          <span className="text-[10px] tracking-[0.3em] text-muted uppercase writing-vertical font-bold"
            style={{ writingMode: "vertical-rl", textOrientation: "mixed", transform: "translateZ(10px)" }}
          >
            EST. 1999
          </span>
          <div className="w-px h-16 bg-white/10" />
        </MouseTilt>
      </motion.div>
    </section>
  );
}
