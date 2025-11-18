"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface Skill {
  name: string;
  level: number; // 0-100
  category: string;
  icon?: React.ReactNode;
  color?: string;
}

interface SkillsGraphProps {
  skills: Skill[];
  className?: string;
}

export function SkillsGraph({ skills, className = "" }: SkillsGraphProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Get unique categories
  const categories = Array.from(new Set(skills.map((skill) => skill.category)));

  // Filter skills by selected category
  const filteredSkills = selectedCategory
    ? skills.filter((skill) => skill.category === selectedCategory)
    : skills;

  // Default colors for categories
  const categoryColors: Record<string, string> = {
    Frontend: "from-teal-500 to-blue-500",
    Backend: "from-purple-500 to-pink-500",
    Tools: "from-amber-500 to-red-500",
    "Soft Skills": "from-emerald-500 to-teal-500",
    Mobile: "from-blue-500 to-indigo-500",
  };

  return (
    <div className={`w-full ${className}`} ref={ref}>
      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-8">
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

      {/* Skills visualization */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              animate={
                inView
                  ? {
                      opacity: 1,
                      y: 0,
                      transition: { delay: index * 0.1, duration: 0.5 },
                    }
                  : { opacity: 0, y: 20 }
              }
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
              className="relative p-5 overflow-hidden bg-white rounded-lg shadow-md dark:bg-slate-800"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">{skill.name}</h3>
                <span
                  className={`text-sm font-bold ${
                    skill.level >= 80
                      ? "text-teal-500"
                      : skill.level >= 60
                      ? "text-blue-500"
                      : "text-slate-500"
                  }`}
                >
                  {skill.level}%
                </span>
              </div>

              <div className="relative h-3 mb-4 overflow-hidden bg-slate-200 rounded-full dark:bg-slate-700">
                <motion.div
                  initial={{ width: 0 }}
                  animate={
                    inView
                      ? {
                          width: `${skill.level}%`,
                          transition: {
                            delay: index * 0.1 + 0.3,
                            duration: 1,
                            ease: "easeOut",
                          },
                        }
                      : { width: 0 }
                  }
                  className={`absolute top-0 left-0 h-full bg-gradient-to-r ${
                    categoryColors[skill.category] || "from-teal-500 to-blue-500"
                  }`}
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {skill.category}
                </span>
                {hoveredSkill === skill.name && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-xs font-medium text-teal-500"
                  >
                    {skill.level >= 80
                      ? "Expert"
                      : skill.level >= 60
                      ? "Advanced"
                      : skill.level >= 40
                      ? "Intermediate"
                      : "Beginner"}
                  </motion.div>
                )}
              </div>

              {/* Background decoration */}
              <div
                className={`absolute top-0 right-0 w-24 h-24 -mt-8 -mr-8 rounded-full opacity-10 bg-gradient-to-br ${
                  categoryColors[skill.category] || "from-teal-500 to-blue-500"
                }`}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}