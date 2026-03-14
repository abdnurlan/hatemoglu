"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Shield, Clock, Lightbulb, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import MouseTilt from "@/components/ui/MouseTilt";
import { stats } from "@/lib/data";

const values = [
  { icon: Shield, text: "Premium Keyfiyyət" },
  { icon: Clock, text: "Vaxtında Təhvil" },
  { icon: Lightbulb, text: "İnnovativ Həllər" },
  { icon: Users, text: "Peşəkar Komanda" },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 lg:py-40 bg-background overflow-hidden"
    >
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-accent/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <MouseTilt intensity={10} className="preserve-3d">
              <motion.div 
                initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
                whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                style={{ y: imgY, transformStyle: "preserve-3d" }} 
                className="relative"
              >
                <div className="relative overflow-hidden rounded-lg depth-shadow">
                  <img
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                    alt="Hatemoğlu İnşaat"
                    className="w-full h-125 object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background/50 to-transparent" />
                </div>
                {/* Accent decorative blocks with different Z-indices for 3D depth */}
                <div 
                  className="absolute -bottom-8 -right-8 w-40 h-40 border border-accent/20 rounded-lg -z-10" 
                  style={{ transform: "translateZ(-40px)" }}
                />
                <div 
                  className="absolute -top-8 -left-8 w-24 h-24 bg-accent/8 rounded-lg -z-10" 
                  style={{ transform: "translateZ(-20px)" }}
                />
              </motion.div>

              {/* Experience Badge with high Z-offset */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -bottom-10 right-6 lg:right-12 glass rounded-xl px-10 py-8 text-center depth-shadow group"
                style={{ transform: "translateZ(60px)" }}
              >
                <div className="text-6xl font-bold text-accent leading-none group-hover:scale-110 transition-transform duration-500">25+</div>
                <p className="text-foreground text-sm mt-3 font-semibold tracking-widest uppercase">İllik Təcrübə</p>
              </motion.div>
            </MouseTilt>
          </motion.div>

          {/* Content Column */}
          <div>
            <SectionHeading
              label="Haqqımızda"
              title="Tikintidə Keyfiyyətin Ünvanı"
              align="left"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-5 -mt-10"
            >
              <p className="text-muted-light leading-relaxed text-base">
                Hatemoğlu İnşaat 25 ildən artıq təcrübəsi ilə Azərbaycanın
                aparıcı tikinti və memarlıq şirkətlərindən biridir. Biz hər
                layihədə mükəmməllik standartlarını tətbiq edərək, müştərilərimizin
                arzularını reallığa çeviririk.
              </p>
              <p className="text-muted-light leading-relaxed text-base">
                Premium materiallar, innovativ texnologiyalar və peşəkar komandamız
                ilə yaşayış, kommersiya və ictimai binaların tikintisində lider
                mövqeyimizi qoruyuruq. Keyfiyyət, vaxtında təhvil və müştəri
                məmnuniyyəti bizim əsas prioritetlərimizdir.
              </p>
            </motion.div>

            {/* Values Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 grid grid-cols-2 gap-4"
            >
              {values.map((item, i) => (
                <MouseTilt key={i} intensity={5} className="preserve-3d">
                  <div
                    className="flex items-center gap-3 p-5 bg-surface rounded-lg border border-border hover:border-accent/20 transition-all duration-500 group preserve-3d h-full depth-shadow"
                  >
                    <div className="w-10 h-10 rounded-sm bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-all duration-500 group-hover:translate-z-10 shadow-sm shadow-accent/5">
                      <item.icon size={18} className="text-accent group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <span className="text-foreground text-sm font-bold tracking-tight group-hover:translate-z-5 transition-transform duration-500">{item.text}</span>
                  </div>
                </MouseTilt>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-28 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 p-10 lg:p-14 bg-surface rounded-xl border border-border"
        >
          {stats.map((stat, i) => (
            <AnimatedCounter
              key={i}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
