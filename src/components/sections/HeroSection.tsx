"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/src/lib/use-reduced-motion";
import { staggerContainer, fadeInUp } from "@/src/lib/animations";
import { 
  ArrowDown, Github, Linkedin, Mail, ExternalLink, Star
} from "lucide-react";
import Link from "next/link";
import { AnimatedIcon, Tooltip } from "@/src/components/ui/MicroInteractions";

/**
 * HeroSection - Client Component Boundary
 * 
 * This component handles all hero animations and interactive elements.
 * Isolated as client component to allow home page to be Server Component.
 * 
 * Performance Impact:
 * - Bundle: ~15KB (framer-motion + interactions)
 * - FCP: No impact (loads after initial paint)
 * - Graceful Degradation: Falls back to static content without JS
 */

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  // Disable animations if user prefers reduced motion
  const containerVariantsAdapted = shouldReduceMotion ? {} : staggerContainer;
  const itemVariantsAdapted = shouldReduceMotion ? {} : itemVariants;

  const socialLinks = [
    { 
      icon: Github, 
      href: "https://github.com/Fuentes771", 
      label: "GitHub",
      value: 1,
    },
    { 
      icon: Linkedin, 
      href: "https://www.linkedin.com/in/m-sulthon-alfarizky-630622174/", 
      label: "LinkedIn",
      value: 1,
    },
    { 
      icon: Mail, 
      href: "mailto:sulthon.alfarizky@email.com", 
      label: "Email",
      value: 2,
    },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      <motion.div
        variants={containerVariantsAdapted}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center justify-center max-w-4xl text-center"
      >
        {/* Welcome Badge */}
        <motion.div variants={itemVariantsAdapted} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-teal-700 rounded-full bg-teal-50/80 dark:bg-teal-500/10 dark:text-teal-300 backdrop-blur-sm border border-teal-200/50 dark:border-teal-500/20">
            <Star className="w-4 h-4" />
            Welcome to my creative space
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          variants={itemVariantsAdapted}
          className="mb-6 text-5xl font-bold leading-tight md:text-7xl text-transparent bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text animate-title"
        >
          Halo, saya adalah <br /> Developer Kreatif
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariantsAdapted}
          className="max-w-2xl mb-8 text-lg leading-relaxed text-gray-700 md:text-xl dark:text-gray-300"
        >
          Saya menciptakan pengalaman web yang{" "}
          <span className="font-bold text-teal-700 dark:text-teal-300">mengesankan</span>,{" "}
          <span className="font-bold text-teal-600 dark:text-teal-300">interaktif</span>, dan{" "}
          <span className="font-bold text-teal-700 dark:text-teal-300">inovatif</span> dengan teknologi modern.
        </motion.p>

        {/* Divider */}
        <motion.div
          variants={itemVariantsAdapted}
          className="w-32 h-1 mb-8 rounded-full bg-linear-to-r from-teal-600 via-teal-500 to-teal-600"
        />

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariantsAdapted}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row mb-12"
        >
          <Link href="/projects">
            <motion.button
              whileHover={!shouldReduceMotion ? { scale: 1.05, boxShadow: "0 20px 25px rgba(20, 184, 166, 0.2)" } : {}}
              whileTap={!shouldReduceMotion ? { scale: 0.95 } : {}}
              className="px-8 py-3 font-semibold text-white transition-all rounded-xl shadow-lg bg-linear-to-r from-teal-600 to-teal-700 hover:shadow-xl flex items-center gap-2"
            >
              Lihat Proyekku
              <ExternalLink className="w-4 h-4" />
            </motion.button>
          </Link>

          <motion.button
            whileHover={!shouldReduceMotion ? { scale: 1.05 } : {}}
            whileTap={!shouldReduceMotion ? { scale: 0.95 } : {}}
            onClick={() => {
              const element = document.getElementById("features");
              element?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3 font-semibold text-teal-700 transition-all border-2 border-teal-300 rounded-xl dark:text-teal-300 dark:border-teal-400/50 hover:bg-teal-50 dark:hover:bg-teal-500/5"
          >
            Tentang Saya
          </motion.button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariantsAdapted}
          className="flex justify-center gap-4 mt-8"
        >
          {socialLinks.map((social, idx) => (
            <Tooltip key={idx} content={social.label}>
              <motion.a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={!shouldReduceMotion ? { scale: 1.15, y: -4 } : {}}
                whileTap={!shouldReduceMotion ? { scale: 0.95 } : {}}
                className="p-3 transition-all rounded-full text-slate-600 bg-slate-100/80 dark:bg-slate-800/50 dark:text-slate-300 hover:bg-teal-600 hover:text-white dark:hover:bg-teal-600"
                data-egg="fibonacci"
                data-value={social.value}
                aria-label={social.label}
              >
                <AnimatedIcon icon={social.icon} size={20} />
              </motion.a>
            </Tooltip>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={!shouldReduceMotion ? { y: [0, 10, 0] } : {}}
        transition={!shouldReduceMotion ? { duration: 2, repeat: Infinity } : {}}
        className="absolute z-10 -translate-x-1/2 bottom-10 left-1/2"
      >
        <ArrowDown className="w-6 h-6 text-teal-600 dark:text-teal-400 animate-bounce opacity-70" />
      </motion.div>
    </section>
  );
}
