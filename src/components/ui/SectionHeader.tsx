"use client";

import { motion } from "framer-motion";
import React from "react";

interface SectionHeaderProps {
  tag?: string;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  centered?: boolean;
}

export function SectionHeader({ tag, title, subtitle, icon, centered = true }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={centered ? "text-center" : ""}
    >
      {tag && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-teal-700 rounded-full bg-teal-50/80 dark:bg-teal-500/10 dark:text-teal-300 backdrop-blur-sm border border-teal-200/50 dark:border-teal-500/20 mb-4"
        >
          {icon}
          {tag}
        </motion.div>
      )}

      <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text mb-4">
        {title}
      </h2>

      {subtitle && (
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
