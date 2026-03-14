"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Hammer,
  Compass,
  Home,
  Palette,
  Trees,
  Factory,
  ClipboardCheck,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MouseTilt from "@/components/ui/MouseTilt";
import { services } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Hammer,
  Compass,
  Home,
  Palette,
  Trees,
  Factory,
  ClipboardCheck,
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export default function Services() {
  return (
    <section id="services" className="py-28 lg:py-40 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Xidmətlər"
          title="Peşəkar Tikinti Həlləri"
          description="Konseptdən reallaşdırmaya qədər tam spektrli tikinti və dizayn xidmətləri təklif edirik."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={cardVariants}
              >
                <MouseTilt intensity={8} className="h-full">
                  <div className="group relative p-8 bg-background rounded-sm border border-border hover:border-accent/30 transition-all duration-500 h-full overflow-hidden preserve-3d">
                    {/* Accent line top */}
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                    <div className="relative z-10 preserve-3d">
                      <div 
                        className="w-12 h-12 rounded-sm bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-all duration-500 group-hover:translate-z-10"
                        style={{ transform: "translateZ(0px)" }}
                      >
                        {Icon && (
                          <Icon
                            size={22}
                            className="text-accent group-hover:scale-110 transition-transform duration-300"
                          />
                        )}
                      </div>
                      <h3 
                        className="text-foreground font-bold text-lg mb-3 group-hover:text-accent transition-all duration-500 group-hover:translate-z-5"
                        style={{ transform: "translateZ(0px)" }}
                      >
                        {service.title}
                      </h3>
                      <p 
                        className="text-muted text-sm leading-relaxed transition-all duration-500 group-hover:translate-z-2"
                        style={{ transform: "translateZ(0px)" }}
                      >
                        {service.description}
                      </p>
                    </div>

                    {/* Hover background glow */}
                    <div className="absolute inset-0 bg-linear-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </MouseTilt>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
