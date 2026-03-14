"use client";

import { motion } from "framer-motion";
import { Award, Shield, Clock, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import MouseTilt from "@/components/ui/MouseTilt";

const awards = [
  {
    icon: Award,
    title: "Ən Yaxşı Tikinti Şirkəti",
    year: "2023",
    org: "Azərbaycan Tikinti Assosiasiyası",
  },
  {
    icon: Shield,
    title: "Keyfiyyət Sertifikatı ISO 9001",
    year: "2022",
    org: "Beynəlxalq Standartlar Təşkilatı",
  },
  {
    icon: Clock,
    title: "Vaxtında Təhvil Mükafatı",
    year: "2023",
    org: "Tikinti Sənayesi Palatası",
  },
  {
    icon: Users,
    title: "Müştəri Məmnuniyyəti Lideri",
    year: "2024",
    org: "İstehlakçı Hüquqları Təşkilatı",
  },
];

const trustStats = [
  { value: 25, suffix: "+", label: "İllik Fəaliyyət" },
  { value: 350, suffix: "+", label: "Tamamlanmış Layihə" },
  { value: 98, suffix: "%", label: "Müştəri Məmnuniyyəti" },
  { value: 15, suffix: "+", label: "Mükafat və Sertifikat" },
];

export default function Trust() {
  return (
    <section className="py-28 lg:py-40 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Etibar & Mükafatlar"
          title="Sənayedə Tanınmış Lider"
          description="Keyfiyyətə sadiq qalaraq qazandığımız mükafatlar və müştərilərimizin etibarı."
        />

        {/* Awards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {awards.map((award, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <MouseTilt intensity={10} className="h-full">
                <div className="group p-8 bg-surface rounded-sm border border-border hover:border-accent/30 transition-all duration-500 text-center h-full preserve-3d depth-shadow">
                  <div 
                    className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-all duration-500 group-hover:translate-z-10"
                    style={{ transform: "translateZ(0px)" }}
                  >
                    <award.icon size={28} className="text-accent" />
                  </div>
                  <h3 
                    className="text-foreground font-bold text-sm mb-2 group-hover:translate-z-5 transition-transform duration-500"
                    style={{ transform: "translateZ(0px)" }}
                  >
                    {award.title}
                  </h3>
                  <p 
                    className="text-accent text-xs font-semibold mb-2 group-hover:translate-z-2 transition-transform duration-500"
                    style={{ transform: "translateZ(0px)" }}
                  >
                    {award.year}
                  </p>
                  <p 
                    className="text-muted text-xs leading-relaxed"
                    style={{ transform: "translateZ(0px)" }}
                  >
                    {award.org}
                  </p>
                </div>
              </MouseTilt>
            </motion.div>
          ))}
        </div>

        {/* Trust Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <MouseTilt intensity={4}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 p-10 lg:p-14 bg-surface rounded-sm border border-border depth-shadow preserve-3d">
              {trustStats.map((stat, i) => (
                <div key={i} className="preserve-3d" style={{ transform: "translateZ(20px)" }}>
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    label={stat.label}
                  />
                </div>
              ))}
            </div>
          </MouseTilt>
        </motion.div>

        {/* Marquee Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 overflow-hidden"
        >
          <p className="text-center text-muted text-xs tracking-[0.2em] uppercase mb-8">
            Tərəfdaşlarımız
          </p>
          <div className="relative flex overflow-hidden">
            <motion.div
              animate={{ x: [0, -1200] }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex shrink-0 gap-16 items-center"
            >
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="w-24 h-12 bg-surface-light rounded-sm flex items-center justify-center text-muted text-xs font-medium opacity-40 hover:opacity-80 transition-opacity shrink-0"
                >
                  Partner {(i % 6) + 1}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
