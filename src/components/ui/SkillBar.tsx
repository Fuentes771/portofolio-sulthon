"use client";

import { motion } from "framer-motion";

interface SkillBarProps {
  name: string;
  level: number;
  color?: string;
}

export function SkillBar({ name, level, color = "from-teal-600 to-teal-700" }: SkillBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <span className="font-medium text-slate-900 dark:text-white">{name}</span>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-sm font-bold text-teal-600 dark:text-teal-400"
        >
          {level}%
        </motion.span>
      </div>

      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1.5, ease: "easeOut" }}
          className={`h-full bg-linear-to-r ${color} rounded-full`}
        />
      </div>
    </motion.div>
  );
}
