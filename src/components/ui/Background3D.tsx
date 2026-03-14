"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useEffect, useState } from "react";

export default function Background3D() {
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll();

  // Mouse Parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 30 });

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX / innerWidth) - 0.5);
      mouseY.set((clientY / innerHeight) - 0.5);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -900]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  
  // Mouse movement transforms - higher intensity for background
  const moveX1 = useTransform(springX, [-0.5, 0.5], ["-40px", "40px"]);
  const moveY1 = useTransform(springY, [-0.5, 0.5], ["-40px", "40px"]);
  const moveX2 = useTransform(springX, [-0.5, 0.5], ["60px", "-60px"]);
  const moveY2 = useTransform(springY, [-0.5, 0.5], ["60px", "-60px"]);

  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const rotateZ1 = useTransform(scrollYProgress, [0, 1], [0, 30]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#050505]">
      {/* Perspective Container */}
      <div className="absolute inset-0 perspective-1200">
        
        {/* Advanced 3D Blueprint Grid */}
        <motion.div
          style={{ 
            y: y3,
            x: moveX2,
            rotateX: 70,
            rotateZ: rotateZ1,
            transformStyle: "preserve-3d"
          }}
          className="absolute bottom-[-20%] left-[-10%] w-[150vw] h-[150vh] opacity-[0.05]"
        >
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(to right, rgba(200,16,46,0.2) 1px, transparent 1px), 
              linear-gradient(to bottom, rgba(200,16,46,0.2) 1px, transparent 1px),
              linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), 
              linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: "200px 200px, 200px 200px, 40px 40px, 40px 40px"
          }} />
          
          {/* Depth lines for the grid */}
          {[...Array(5)].map((_, i) => (
            <div
              key={`grid-depth-${i}`}
              className="absolute inset-0 border border-white/[0.02]"
              style={{ transform: `translateZ(${(i + 1) * -40}px)` }}
            />
          ))}
        </motion.div>

        {/* Floating Architectural Element 1 - Wireframe Cube */}
        <motion.div
          style={{ 
            y: y1, 
            x: moveX1,
            rotateX: rotate1, 
            rotateY: rotate2, 
            transformStyle: "preserve-3d" 
          }}
          className="absolute top-[10%] right-[5%] w-80 h-80 opacity-20"
        >
          <div className="absolute inset-0 border border-accent/20 rounded-lg preserve-3d">
            <div className="absolute inset-0 border border-accent/10 rounded-lg translate-z-20" />
            <div className="absolute inset-0 border border-accent/10 rounded-lg translate-z-[-20px]" />
            <div className="absolute inset-0 bg-accent/[0.02] backdrop-blur-sm" />
          </div>
        </motion.div>

        {/* Floating Architectural Element 2 - Rotating Rings */}
        <motion.div
          style={{ 
            y: y2, 
            x: moveX2,
            rotateX: rotate2, 
            rotateY: rotate1, 
            transformStyle: "preserve-3d" 
          }}
          className="absolute top-[60%] left-[-5%] w-96 h-96 opacity-10"
        >
          {[...Array(3)].map((_, i) => (
            <div
              key={`ring-${i}`}
              className="absolute inset-0 border border-white/10 rounded-full"
              style={{ 
                transform: `rotateX(${i * 45}deg) rotateY(${i * 30}deg) translateZ(${i * 20}px)`,
                borderWidth: '1px'
              }}
            />
          ))}
        </motion.div>

        {/* Light Rays - Refined */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`ray-${i}`}
              animate={{
                opacity: [0.1, 0.3, 0.1],
                rotate: [0, (i % 2 === 0 ? 5 : -5), 0],
              }}
              transition={{
                duration: 25 + i * 5,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ x: moveX1, y: moveY1, transform: `rotate(${i * 120}deg)` }}
              className="absolute top-[-50%] left-[-20%] w-[200%] h-[200%] bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,rgba(200,16,46,0.03)_10deg,transparent_20deg)]"
            />
          ))}
        </div>

        {/* Ambient Floating Fragments */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`frag-${i}`}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0.1, 0.4, 0.1],
              y: [0, -200, 0],
              x: [0, (i % 2 === 0 ? 80 : -80), 0],
              rotateZ: [0, 360],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ 
              x: i % 2 === 0 ? moveX1 : moveX2,
              y: i % 2 === 0 ? moveY1 : moveY2,
              transformStyle: "preserve-3d",
              translateZ: i * -30,
              top: `${(i * 9) % 100}%`,
              left: `${(i * 17) % 100}%`,
            }}
            className={`absolute border border-white/10 ${i % 3 === 0 ? "w-4 h-4 bg-accent/5 rotate-45" : "w-2 h-8 bg-white/5"}`}
          />
        ))}

        {/* Global Lighting */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(10,10,10,0.8)_100%)]" />
        <div className="absolute top-[-30%] left-[-10%] w-[150%] h-[150%] bg-accent/[0.02] blur-[200px] rounded-full" />
      </div>
    </div>
  );
}
