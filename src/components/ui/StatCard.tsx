"use client";

import { motion } from "framer-motion";
import React from "react";

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  subtitle?: string;
  highlighted?: boolean;
}

export function StatCard({ icon, title, value, subtitle, highlighted = false }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className={`
        rounded-2xl p-6 transition-all
        ${highlighted 
          ? "bg-linear-to-br from-teal-600 to-teal-700 text-white shadow-xl" 
          : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
        }
      `}
    >
      <div className="flex items-start justify-between mb-4">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className={`
            p-3 rounded-lg
            ${highlighted ? "bg-white/20" : "bg-teal-100 dark:bg-teal-500/10"}
          `}
        >
          {React.cloneElement(icon as React.ReactElement, {
            className: `w-6 h-6 ${highlighted ? "text-white" : "text-teal-600 dark:text-teal-400"}`,
          })}
        </motion.div>
      </div>

      <div className="mb-2">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-bold mb-1"
        >
          {value}
        </motion.div>
        <p className={`font-medium ${highlighted ? "text-white/90" : ""}`}>{title}</p>
      </div>

      {subtitle && (
        <p className={`text-sm ${highlighted ? "text-white/70" : "text-gray-600 dark:text-gray-400"}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
