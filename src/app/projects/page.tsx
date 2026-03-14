"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { MapPin, ArrowRight, Filter } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MouseTilt from "@/components/ui/MouseTilt";
import MagneticButton from "@/components/ui/MagneticButton";
import { projects, projectCategories, type ProjectCategory } from "@/lib/data";

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | "all">(
    "all"
  );
  const [showFilters, setShowFilters] = useState(false);

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category.includes(activeFilter));

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 bg-background overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1920&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-background/60 to-background" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-accent" />
              <span className="text-accent text-sm font-medium tracking-[0.2em] uppercase">
                Layihə Albumu
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6">
              Layihələrimiz
            </h1>
            <p className="text-muted text-lg max-w-2xl leading-relaxed">
              Hər biri peşəkarlıq və mükəmməlliklə icra edilmiş tikinti,
              memarlıq və dizayn layihələrimizlə tanış olun.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12"
          >
            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-sm text-foreground text-sm mb-4"
            >
              <Filter size={16} />
              Filtrlər
            </button>

            {/* Filter pills */}
            <div
              className={`flex flex-wrap gap-3 ${showFilters ? "block" : "hidden lg:flex"}`}
            >
              <MagneticButton distance={20}>
                <button
                  onClick={() => setActiveFilter("all")}
                  className={`px-6 py-2.5 rounded-sm text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                    activeFilter === "all"
                      ? "bg-accent text-white depth-shadow"
                      : "bg-surface border border-border text-muted-light hover:text-foreground hover:border-accent/30"
                  }`}
                >
                  Hamısı
                </button>
              </MagneticButton>
              {projectCategories.map((cat) => (
                <MagneticButton key={cat.id} distance={20}>
                  <button
                    onClick={() => setActiveFilter(cat.id)}
                    className={`px-6 py-2.5 rounded-sm text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                      activeFilter === cat.id
                        ? "bg-accent text-white depth-shadow"
                        : "bg-surface border border-border text-muted-light hover:text-foreground hover:border-accent/30"
                    }`}
                  >
                    {cat.label}
                  </button>
                </MagneticButton>
              ))}
            </div>
          </motion.div>

          {/* Project Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000"
            >
              {filteredProjects.map((project, i) => (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <MouseTilt intensity={6} className="h-full">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group block h-full preserve-3d"
                    >
                      <div className="relative overflow-hidden rounded-xl aspect-4/3 depth-shadow preserve-3d h-full">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

                        {/* Tags */}
                        <div className="absolute top-5 left-5 flex gap-2" style={{ transform: "translateZ(30px)" }}>
                          <span className="px-3 py-1.5 bg-accent/90 text-white text-[10px] font-bold tracking-wider uppercase backdrop-blur-sm rounded-sm">
                            {project.year}
                          </span>
                        </div>

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-7 preserve-3d" style={{ transform: "translateZ(50px)" }}>
                          <div className="flex items-center gap-1.5 text-muted-light text-[10px] mb-2 font-bold uppercase tracking-wider">
                            <MapPin size={11} className="text-accent" />
                            {project.location}
                          </div>
                          <h3 className="text-white font-bold text-2xl mb-2 group-hover:text-accent transition-colors duration-300">
                            {project.title}
                          </h3>
                          <p className="text-muted-light text-sm line-clamp-2 leading-relaxed">
                            {project.description}
                          </p>
                          <div className="flex items-center gap-2 text-accent text-sm font-bold mt-4 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                            Ətraflı Baxın
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </MouseTilt>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted text-lg">
                Bu kateqoriyada layihə tapılmadı.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
