"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border perspective-1000">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28 preserve-3d">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12 preserve-3d">
          {/* Brand */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 preserve-3d"
          >
            <div className="flex items-center gap-4 mb-8 group cursor-default">
              <div className="w-12 h-12 bg-accent rounded-sm flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 depth-shadow">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <div className="preserve-3d" style={{ transform: "translateZ(10px)" }}>
                <span className="text-foreground font-bold text-xl tracking-tight group-hover:text-accent transition-colors duration-300">
                  HATEMOĞLU
                </span>
                <span className="block text-[10px] tracking-[0.4em] text-muted uppercase font-bold mt-0.5">
                  İnşaat
                </span>
              </div>
            </div>
            <p className="text-muted-light text-base leading-relaxed max-w-md mb-10 font-light">
              {siteConfig.description}
            </p>
            <div className="flex gap-5 preserve-3d">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-sm bg-background border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all duration-500 depth-shadow hover-3d"
                style={{ transform: "translateZ(20px)" }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 transition-transform group-hover:scale-110">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="preserve-3d"
          >
            <h4 className="text-foreground font-bold text-xs mb-8 uppercase tracking-[0.2em] flex items-center gap-3">
              <div className="w-6 h-px bg-accent" />
              Naviqasiya
            </h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-light text-sm hover:text-accent transition-all duration-300 flex items-center gap-2 group translate-x-0 hover:translate-x-2"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="preserve-3d"
          >
            <h4 className="text-foreground font-bold text-xs mb-8 uppercase tracking-[0.2em] flex items-center gap-3">
              <div className="w-6 h-px bg-accent" />
              Əlaqə
            </h4>
            <ul className="space-y-6">
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-start gap-4 text-muted-light text-sm hover:text-accent transition-all duration-300 group"
                >
                  <div className="w-8 h-8 rounded-sm bg-background border border-border flex items-center justify-center shrink-0 group-hover:border-accent/30 group-hover:bg-accent/5 transition-all">
                    <Phone size={14} className="text-accent" />
                  </div>
                  <span className="mt-1.5 font-medium">{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-4 text-muted-light text-sm hover:text-accent transition-all duration-300 group"
                >
                  <div className="w-8 h-8 rounded-sm bg-background border border-border flex items-center justify-center shrink-0 group-hover:border-accent/30 group-hover:bg-accent/5 transition-all">
                    <Mail size={14} className="text-accent" />
                  </div>
                  <span className="mt-1.5 font-medium">{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-4 text-muted-light text-sm group">
                  <div className="w-8 h-8 rounded-sm bg-background border border-border flex items-center justify-center shrink-0 transition-all">
                    <MapPin size={14} className="text-accent" />
                  </div>
                  <span className="mt-1.5 font-medium leading-relaxed">{siteConfig.address}</span>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 pt-10 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <p className="text-muted text-xs font-medium tracking-wide">
            © {new Date().getFullYear()} Hatemoğlu İnşaat. Bütün hüquqlar
            qorunur.
          </p>
          <div className="flex items-center gap-4">
            <div className="w-10 h-px bg-border" />
            <p className="text-muted text-[10px] uppercase tracking-[0.3em] font-bold">
              Mükəmməlliyin memarlığı
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
