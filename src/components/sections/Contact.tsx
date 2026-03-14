"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { siteConfig } from "@/lib/data";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic here
    alert("Mesajınız göndərildi! Ən qısa zamanda sizinlə əlaqə saxlayacağıq.");
    setFormState({ name: "", phone: "", email: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Telefon",
      value: siteConfig.phone,
      href: `tel:${siteConfig.phone}`,
    },
    {
      icon: Mail,
      label: "E-poçt",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      icon: MapPin,
      label: "Ünvan",
      value: siteConfig.address,
      href: "#",
    },
  ];

  return (
    <section id="contact" className="py-28 lg:py-40 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Əlaqə"
          title="Layihənizi Müzakirə Edək"
          description="Tikinti və ya dizayn layihəniz haqqında bizimlə əlaqə saxlayın. Pulsuz konsultasiya üçün müraciət edin."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 perspective-1000">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8 preserve-3d">
            {contactInfo.map((info, i) => (
              <motion.a
                key={i}
                href={info.href}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-5 group hover-3d preserve-3d"
              >
                <div 
                  className="w-14 h-14 rounded-sm bg-background border border-border flex items-center justify-center shrink-0 group-hover:border-accent/30 group-hover:bg-accent/5 transition-all duration-500 depth-shadow"
                  style={{ transform: "translateZ(20px)" }}
                >
                  <info.icon
                    size={22}
                    className="text-accent group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="preserve-3d" style={{ transform: "translateZ(10px)" }}>
                  <p className="text-muted text-[10px] uppercase tracking-[0.2em] mb-1.5 font-bold">
                    {info.label}
                  </p>
                  <p className="text-foreground text-base font-medium group-hover:text-accent transition-colors duration-300">
                    {info.value}
                  </p>
                </div>
              </motion.a>
            ))}

            {/* WhatsApp CTA */}
            <MagneticButton>
              <motion.a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center gap-3 px-8 py-5 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-sm transition-all duration-500 w-fit depth-shadow hover-3d"
                style={{ transform: "translateZ(30px)" }}
              >
                <MessageCircle size={22} />
                <span className="text-base font-bold tracking-wide">WhatsApp ilə Yazın</span>
              </motion.a>
            </MagneticButton>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="p-8 lg:p-10 bg-background border border-border rounded-lg depth-shadow hover-3d preserve-3d">
              <form onSubmit={handleSubmit} className="space-y-6 preserve-3d" style={{ transform: "translateZ(20px)" }}>
                {/* ... grid row ... */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="relative">
                    <label
                      className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                        focused === "name" || formState.name
                          ? "top-2 text-[10px] text-accent font-bold"
                          : "top-4 text-sm text-muted"
                      }`}
                    >
                      Ad, Soyad *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      className="w-full pt-6 pb-3 px-4 bg-surface/50 border border-border rounded-sm text-foreground text-sm focus:border-accent focus:outline-none transition-all duration-300"
                    />
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <label
                      className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                        focused === "phone" || formState.phone
                          ? "top-2 text-[10px] text-accent font-bold"
                          : "top-4 text-sm text-muted"
                      }`}
                    >
                      Telefon *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState({ ...formState, phone: e.target.value })
                      }
                      onFocus={() => setFocused("phone")}
                      onBlur={() => setFocused(null)}
                      className="w-full pt-6 pb-3 px-4 bg-surface/50 border border-border rounded-sm text-foreground text-sm focus:border-accent focus:outline-none transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="relative">
                  <label
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      focused === "email" || formState.email
                        ? "top-2 text-[10px] text-accent font-bold"
                        : "top-4 text-sm text-muted"
                    }`}
                  >
                    E-poçt
                  </label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    className="w-full pt-6 pb-3 px-4 bg-surface/50 border border-border rounded-sm text-foreground text-sm focus:border-accent focus:outline-none transition-all duration-300"
                  />
                </div>

                {/* Message */}
                <div className="relative">
                  <label
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      focused === "message" || formState.message
                        ? "top-2 text-[10px] text-accent font-bold"
                        : "top-4 text-sm text-muted"
                    }`}
                  >
                    Mesajınız *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    className="w-full pt-6 pb-3 px-4 bg-surface/50 border border-border rounded-sm text-foreground text-sm focus:border-accent focus:outline-none transition-all duration-300 resize-none"
                  />
                </div>

                <MagneticButton>
                  <button
                    type="submit"
                    className="group relative flex items-center gap-3 px-10 py-4.5 bg-accent hover:bg-accent-dark text-white text-sm font-bold tracking-wider rounded-sm transition-all duration-500 overflow-hidden depth-shadow"
                  >
                    <span className="relative z-10">Göndər</span>
                    <Send
                      size={18}
                      className="relative z-10 group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </MagneticButton>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
