"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Zap as ZapIcon } from "lucide-react";
import { useInView } from "react-intersection-observer";

/**
 * SkillsSection - Client Component
 * 
 * Interactive skills display with category filtering.
 * Must be client-side for animations and interactions.
 * 
 * Performance Impact:
 * - Bundle: ~8KB (animations + framer-motion)
 * - Can be lazy loaded below the fold
 */

const techCategories = [
  { 
    name: "Core Skills", 
    techs: ["Jaringan Komputer", "Embedded System", "Analisis Sistem", "Pemograman Komputer", "Internet Of Things", "Database Management", "UI/UX Design"] 
  },
  { 
    name: "Development Tools", 
    techs: ["Visual Studio Code", "Arduino IDE", "Blue J", "Proteus", "Git", "Kanban", "AI"] 
  },
  { 
    name: "Database & Virtualization", 
    techs: ["MySQL", "Virtual Box"] 
  },
  { 
    name: "Networking & Design", 
    techs: ["Cisco Packet Tracer", "Wireshark", "Figma"] 
  },
];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Get unique categories
  const categories = techCategories.map(cat => cat.name);

  // Filter categories by selected
  const filteredCategories = selectedCategory
    ? techCategories.filter((cat) => cat.name === selectedCategory)
    : techCategories;

  return (
    <section className="relative px-4 py-20 bg-linear-to-b from-transparent via-slate-50/3 to-transparent dark:via-slate-950/3">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-teal-700 rounded-full bg-teal-50/80 dark:bg-teal-500/10 dark:text-teal-300 backdrop-blur-sm border border-teal-200/50 dark:border-teal-500/20 mb-4">
            <ZapIcon className="w-4 h-4" />
            Keahlian & Tools
          </span>
          <h2 className="mb-4 text-4xl font-bold text-transparent md:text-5xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
            Keahlian & Tools
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Kompetensi teknis dan perangkat yang saya kuasai
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-8" ref={ref}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
              selectedCategory === null
                ? "bg-teal-500 text-white"
                : "bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
            }`}
          >
            All
          </motion.button>
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                selectedCategory === category
                  ? "bg-teal-500 text-white"
                  : "bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Tech Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {filteredCategories.map((category, idx) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={
                inView
                  ? {
                      opacity: 1,
                      y: 0,
                      transition: { delay: idx * 0.1, duration: 0.5 },
                    }
                  : { opacity: 0, y: 20 }
              }
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
            >
              <h4 className="font-bold text-slate-900 dark:text-white mb-4 text-lg">
                {category.name}
              </h4>
              <div className="space-y-2">
                {category.techs.map((tech, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={
                      inView
                        ? {
                            opacity: 1,
                            x: 0,
                            transition: { delay: idx * 0.1 + i * 0.05, duration: 0.3 },
                          }
                        : { opacity: 0, x: -10 }
                    }
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400"
                  >
                    <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    <span className="text-sm">{tech}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
