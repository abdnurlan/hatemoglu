"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  MapPin,
  Calendar,
  ArrowLeft,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  Phone,
  Tag,
  Layers,
  CheckCircle2,
} from "lucide-react";
import MouseTilt from "@/components/ui/MouseTilt";
import MagneticButton from "@/components/ui/MagneticButton";
import { projects, projectCategories } from "@/lib/data";

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const project = projects.find((p) => p.slug === slug);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<"info" | "gallery">("info");

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">404</h1>
          <p className="text-muted mb-8">Layihə tapılmadı</p>
          <Link
            href="/projects"
            className="px-6 py-3 bg-accent text-white rounded-sm text-sm"
          >
            Layihələrə Qayıt
          </Link>
        </div>
      </div>
    );
  }

  const categoryLabels = project.category
    .map((c) => projectCategories.find((pc) => pc.id === c)?.label)
    .filter(Boolean);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setLightboxIndex((prev) =>
      prev === project.gallery.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setLightboxIndex((prev) =>
      prev === 0 ? project.gallery.length - 1 : prev - 1
    );
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-125 flex items-end overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0"
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-r from-background/60 to-transparent" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pb-12 lg:pb-16">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm font-medium group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Layihələrə Qayıt
            </Link>
          </motion.div>

          <MouseTilt intensity={5} className="max-w-4xl preserve-3d">
            <div className="preserve-3d" style={{ transform: "translateZ(50px)" }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <span className="px-3 py-1.5 bg-accent text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-6 inline-block backdrop-blur-sm">
                  {project.category.join(" / ")}
                </span>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-[1.1] tracking-tight">
                  {project.title}
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-x-10 gap-y-4 text-white/90"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                    <MapPin size={16} className="text-accent" />
                  </div>
                  <span className="text-sm font-bold tracking-wide uppercase">{project.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                    <Calendar size={16} className="text-accent" />
                  </div>
                  <span className="text-sm font-bold tracking-wide uppercase">{project.year}</span>
                </div>
              </motion.div>
            </div>
          </MouseTilt>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-background border-b border-border sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab("info")}
              className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "info"
                  ? "border-accent text-accent"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              Layihə Məlumatı
            </button>
            <button
              onClick={() => setActiveTab("gallery")}
              className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "gallery"
                  ? "border-accent text-accent"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              Qalereya ({project.gallery.length})
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {activeTab === "info" ? (
              <motion.div
                key="info"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
                  {/* Main Content */}
                  <div className="lg:col-span-2 space-y-12">
                    {/* Description */}
                    <div>
                      <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                        <Layers size={20} className="text-accent" />
                        Layihə Haqqında
                      </h2>
                      <p className="text-muted leading-relaxed text-base">
                        {project.description}
                      </p>
                    </div>

                    {/* Concept */}
                    <div>
                      <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                        <Tag size={20} className="text-accent" />
                        Konsept
                      </h2>
                      <div className="p-6 bg-surface rounded-sm border-l-4 border-accent">
                        <p className="text-foreground leading-relaxed italic">
                          &ldquo;{project.concept}&rdquo;
                        </p>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="preserve-3d">
                      <h2 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3 preserve-3d" style={{ transform: "translateZ(20px)" }}>
                        <CheckCircle2 size={20} className="text-accent" />
                        Əsas Xüsusiyyətlər
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 preserve-3d">
                        {project.features.map((feature, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-3 p-4 bg-surface/50 border border-border rounded-lg group hover:border-accent/30 transition-all duration-500 hover-3d preserve-3d"
                          >
                            <div className="w-2 h-2 bg-accent rounded-full group-hover:scale-150 transition-transform duration-500" />
                            <span className="text-foreground text-sm font-medium group-hover:translate-z-5 transition-transform duration-500">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                  {/* Concept Image / Video Placeholder */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="relative aspect-video rounded-xl overflow-hidden depth-shadow preserve-3d"
                  >
                    <img
                      src={project.gallery[0]}
                      alt="Concept"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-accent/10 mix-blend-overlay" />
                  </motion.div>

                  {/* Process Timeline */}
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
                      <div className="w-8 h-px bg-accent" />
                      Konseptdən Reallığa
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {project.features.slice(0, 4).map((feature, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-4 p-6 bg-surface rounded-xl border border-border hover:border-accent/20 transition-all duration-500 hover-3d preserve-3d depth-shadow"
                        >
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 group-hover:translate-z-10 transition-transform">
                            <span className="text-accent font-bold">0{i + 1}</span>
                          </div>
                          <div className="preserve-3d" style={{ transform: "translateZ(10px)" }}>
                            <p className="text-foreground font-bold mb-1 tracking-tight">{feature}</p>
                            <p className="text-muted text-xs leading-relaxed">Yüksək keyfiyyətli materiallar və peşəkar işçilik.</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  </div>
                </div>

                {/* Right: Info Card */}
                <div className="lg:col-span-1">
                  <div className="sticky top-32 p-8 lg:p-10 bg-surface border border-border rounded-2xl depth-shadow hover-3d preserve-3d">
                    <h3 className="text-xl font-bold text-foreground mb-8 preserve-3d" style={{ transform: "translateZ(20px)" }}>Layihə Detalları</h3>
                    <div className="space-y-6 preserve-3d" style={{ transform: "translateZ(10px)" }}>
                      <div>
                        <p className="text-muted text-[10px] uppercase tracking-[0.2em] mb-2 font-bold">Sahə</p>
                        <p className="text-foreground text-lg font-bold">12,500 m²</p>
                      </div>
                      <div className="w-full h-px bg-border" />
                      <div>
                        <p className="text-muted text-[10px] uppercase tracking-[0.2em] mb-2 font-bold">Status</p>
                        <p className="text-accent text-lg font-bold">Tamamlanıb</p>
                      </div>
                      <div className="w-full h-px bg-border" />
                      <div>
                        <p className="text-muted text-[10px] uppercase tracking-[0.2em] mb-2 font-bold">Müştəri</p>
                        <p className="text-foreground text-lg font-bold">Özəl Sifariş</p>
                      </div>
                    </div>
                    <button className="w-full mt-10 py-5 bg-accent hover:bg-accent-dark text-white font-bold tracking-widest uppercase transition-all rounded-sm depth-shadow hover:-translate-y-0.5">
                      Oxşar Layihə İstəyin
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="gallery"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                {/* Gallery Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
                  {project.gallery.map((img, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      onClick={() => openLightbox(i)}
                      className="relative cursor-pointer group overflow-hidden rounded-xl aspect-4/3 depth-shadow hover-3d preserve-3d"
                    >
                      <img
                        src={img}
                        alt={`${project.title} - ${i + 1}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-all duration-500 flex items-center justify-center preserve-3d">
                        <div 
                          className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500"
                          style={{ transform: "translateZ(30px)" }}
                        >
                          <ArrowRight size={24} className="text-white" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-surface">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Oxşar Layihə İstəyirsiniz?
            </h2>
            <p className="text-muted text-lg mb-8 max-w-xl mx-auto">
              Pulsuz konsultasiya üçün bizimlə əlaqə saxlayın. Xəyallarınızı
              reallığa çevirək.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <MagneticButton>
                <Link
                  href="/#contact"
                  className="px-10 py-5 bg-accent hover:bg-accent-dark text-white text-sm font-bold tracking-widest uppercase rounded-sm transition-all depth-shadow inline-block"
                >
                  Əlaqə Saxlayın
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/projects"
                  className="px-10 py-5 border border-foreground/20 text-foreground text-sm font-bold tracking-widest uppercase rounded-sm hover:bg-foreground/5 transition-all depth-shadow inline-block"
                >
                  Digər Layihələr
                </Link>
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-100 bg-background/95 backdrop-blur-xl flex items-center justify-center"
            onClick={() => setLightboxOpen(false)}
          >
            {/* Close */}
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-surface-light flex items-center justify-center text-foreground hover:bg-accent transition-colors"
            >
              <X size={20} />
            </button>

            {/* Nav buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 lg:left-8 z-10 w-12 h-12 rounded-full bg-surface-light flex items-center justify-center text-foreground hover:bg-accent transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 lg:right-8 z-10 w-12 h-12 rounded-full bg-surface-light flex items-center justify-center text-foreground hover:bg-accent transition-colors"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl max-h-[80vh] mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={project.gallery[lightboxIndex]}
                alt={`${project.title} - ${lightboxIndex + 1}`}
                className="max-w-full max-h-[80vh] object-contain rounded-sm"
              />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-muted text-sm">
                {lightboxIndex + 1} / {project.gallery.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
