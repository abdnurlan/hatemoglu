"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 lg:py-6",
          scrolled ? "py-3 lg:py-4" : ""
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className={cn(
            "flex items-center justify-between h-20 px-6 lg:px-10 rounded-2xl transition-all duration-500",
            scrolled 
              ? "glass depth-shadow backdrop-blur-2xl" 
              : "bg-transparent"
          )}>
            {/* Logo */}
            <MagneticButton distance={20}>
              <Link href="/" className="relative z-50 group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 shadow-lg shadow-accent/20">
                    <span className="text-white font-bold text-lg">H</span>
                  </div>
                  <div>
                    <span className="text-foreground font-bold text-lg tracking-tight group-hover:text-accent transition-colors duration-300">
                      HATEMOĞLU
                    </span>
                    <span className="block text-[10px] tracking-[0.3em] text-muted uppercase font-bold mt-0.5">
                      İnşaat
                    </span>
                  </div>
                </div>
              </Link>
            </MagneticButton>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-light hover:text-foreground transition-all duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-500 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-6">
              <MagneticButton distance={15}>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="hidden lg:flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-dark text-white text-[10px] font-bold tracking-[0.2em] uppercase rounded-sm transition-all duration-500 depth-shadow hover:translate-y-[-2px]"
                >
                  <Phone size={14} />
                  Əlaqə
                </a>
              </MagneticButton>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden relative z-50 text-foreground p-2 hover:text-accent transition-colors"
                aria-label="Menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-2xl flex items-center justify-center perspective-1200"
          >
            <div className="flex flex-col items-center justify-center gap-10 preserve-3d">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 40, rotateX: 45, translateZ: -100 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, translateZ: 0 }}
                  exit={{ opacity: 0, y: 20, rotateX: -20, translateZ: -50 }}
                  transition={{ 
                    delay: i * 0.1, 
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="preserve-3d"
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-4xl md:text-5xl font-bold text-foreground hover:text-accent transition-all duration-300 tracking-tight uppercase"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, translateZ: -50 }}
                animate={{ opacity: 1, scale: 1, translateZ: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="preserve-3d mt-6"
              >
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-3 px-10 py-5 bg-accent text-white text-lg font-bold tracking-widest uppercase rounded-sm depth-shadow hover:translate-y-[-2px] transition-transform"
                >
                  <Phone size={20} />
                  {siteConfig.phone}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
