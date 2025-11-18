"use client";

import { motion } from "framer-motion";
import React from "react";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  color: string;
  highlighted?: boolean;
}

export function ServiceCard({ icon, title, description, features, color, highlighted = false }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -12 }}
      className={`
        relative rounded-2xl p-8 transition-all overflow-hidden group
        ${highlighted
          ? `bg-linear-to-br ${color} text-white shadow-2xl`
          : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl"
        }
      `}
    >
      {/* Background Gradient Effect */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity ${color === "from-teal-600 to-teal-700" ? "bg-teal-600" : ""}`} />

      <div className="relative z-10">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className={`
            w-16 h-16 rounded-xl mb-4 flex items-center justify-center
            ${highlighted ? "bg-white/20" : `bg-${color.split("-")[1]}-100 dark:bg-${color.split("-")[1]}-500/10`}
          `}
        >
          {React.cloneElement(icon as React.ReactElement, {
            className: `w-8 h-8 ${highlighted ? "text-white" : "text-teal-600 dark:text-teal-400"}`,
          })}
        </motion.div>

        {/* Title */}
        <h3 className={`text-2xl font-bold mb-3 ${highlighted ? "text-white" : "text-slate-900 dark:text-white"}`}>
          {title}
        </h3>

        {/* Description */}
        <p className={`mb-4 leading-relaxed ${highlighted ? "text-white/90" : "text-gray-600 dark:text-gray-400"}`}>
          {description}
        </p>

        {/* Features */}
        <ul className="space-y-2">
          {features.map((feature, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-start gap-2 text-sm ${highlighted ? "text-white/80" : "text-gray-700 dark:text-gray-300"}`}
            >
              <span className="text-lg mt-0.5">✓</span>
              {feature}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
