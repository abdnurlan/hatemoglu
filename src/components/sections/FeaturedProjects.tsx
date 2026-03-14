"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MouseTilt from "@/components/ui/MouseTilt";
import MagneticButton from "@/components/ui/MagneticButton";
import { projects } from "@/lib/data";

const featured = projects.filter((p) => p.featured);

export default function FeaturedProjects() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-28 lg:py-40 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Seçilmiş Layihələr"
          title="Premium Layihələrimiz"
          description="Hər biri mükəmməlliklə icra edilmiş, ən yaxşı tikinti və dizayn layihələrimiz."
        />
      </div>

      {/* Horizontal Scroll Gallery */}
      <div ref={scrollRef} className="relative">
        <div className="flex gap-6 px-6 lg:px-8 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar">
          {featured.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="snap-center shrink-0 w-[85vw] md:w-[45vw] lg:w-[35vw] xl:w-[28vw]"
            >
              <MouseTilt intensity={6} className="h-full">
                <Link href={`/projects/${project.slug}`} className="group block h-full preserve-3d">
                  <div className="relative overflow-hidden rounded-lg aspect-3/4 depth-shadow preserve-3d h-full">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-background via-background/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

                    {/* Year Tag */}
                    <div className="absolute top-5 left-5" style={{ transform: "translateZ(30px)" }}>
                      <span className="px-3 py-1.5 bg-accent/90 text-white text-[10px] font-semibold tracking-wider uppercase backdrop-blur-sm">
                        {project.year}
                      </span>
                    </div>

                    {/* Content Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-7 preserve-3d" style={{ transform: "translateZ(50px)" }}>
                      <div className="flex items-center gap-1.5 text-muted-light text-xs mb-2">
                        <MapPin size={11} />
                        {project.location}
                      </div>
                      <h3 className="text-foreground font-bold text-xl lg:text-2xl mb-2 group-hover:text-accent transition-colors duration-300 leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-muted text-sm line-clamp-2 mb-4 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex items-center gap-2 text-accent text-sm font-semibold opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        Ətraflı Baxın
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </MouseTilt>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <MagneticButton>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 px-9 py-4 border border-white/15 text-foreground text-sm font-semibold tracking-wide hover:bg-accent hover:border-accent hover:text-white transition-all duration-300 depth-shadow"
            >
              Bütün Layihələrə Baxın
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
