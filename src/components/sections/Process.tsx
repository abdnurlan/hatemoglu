"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import MouseTilt from "@/components/ui/MouseTilt";
import { processSteps } from "@/lib/data";

export default function Process() {
  return (
    <section className="py-28 lg:py-40 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="İş Prosesimiz"
          title="Konseptdən Reallaşdırmaya"
          description="Hər layihəni 6 mərhələli peşəkar proseslə həyata keçiririk."
        />

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-border" />

          {processSteps.map((step, i) => {
            const isEven = i % 2 === 0;

            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`relative flex items-start gap-8 mb-12 last:mb-0 ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 lg:left-1/2 w-3 h-3 bg-accent rounded-full -translate-x-1.5 mt-6 z-10">
                  <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-20" />
                </div>

                {/* Content Card */}
                <div
                  className={`ml-12 lg:ml-0 lg:w-[calc(50%-2rem)] perspective-1200 ${
                    isEven ? "lg:pr-0" : "lg:pl-0"
                  }`}
                >
                  <MouseTilt intensity={5}>
                    <div className="p-8 bg-background rounded-sm border border-border hover:border-accent/20 transition-all duration-500 group preserve-3d depth-shadow">
                      <div className="flex items-center gap-4 mb-6 preserve-3d">
                        <span className="text-accent font-bold text-sm group-hover:translate-z-10 transition-transform duration-500">
                          {String(step.step).padStart(2, "0")}
                        </span>
                        <div className="w-8 h-px bg-accent/30" />
                      </div>
                      <h3 className="text-foreground font-bold text-xl mb-3 group-hover:text-accent transition-all duration-500 group-hover:translate-z-5">
                        {step.title}
                      </h3>
                      <p className="text-muted-light text-sm leading-relaxed group-hover:translate-z-2 transition-transform duration-500 font-light">
                        {step.description}
                      </p>
                    </div>
                  </MouseTilt>
                </div>

                {/* Spacer for other side */}
                <div className="hidden lg:block lg:w-[calc(50%-2rem)]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
