"use client";

import { motion } from "framer-motion";
import { ExternalLink, Calendar, ChevronRight } from "lucide-react";
import { Badge } from "../ui/Badge";

export interface ExperienceCardProps {
  title: string;
  badge: string;
  badgeVariant?: "default" | "secondary" | "success" | "warning" | "danger" | "info";
  period: string;
  context?: string;
  keyMoments?: string[];
  achievements?: string[];
  impact?: string;
  insight?: string;
  techStack?: string[];
  links?: { label: string; url: string }[];
  backgroundPattern?: string;
  icon?: string;
}

export function ExperienceCard({
  title,
  badge,
  badgeVariant = "info",
  period,
  context,
  keyMoments,
  achievements,
  impact,
  insight,
  techStack,
  links,
  backgroundPattern,
  icon,
}: ExperienceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800 shadow-lg hover:shadow-2xl border border-gray-200 dark:border-gray-700 transition-all duration-300"
    >
      {/* Background Pattern/Gradient */}
      <div
        className={`absolute top-0 right-0 w-64 h-64 opacity-5 dark:opacity-10 pointer-events-none ${
          backgroundPattern || "bg-linear-to-br from-teal-500 to-blue-500"
        }`}
        style={{
          maskImage: "radial-gradient(circle at top right, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(circle at top right, black 20%, transparent 70%)",
        }}
      />

      {/* Card Header */}
      <div className="relative p-6 pb-4 border-b border-gray-100 dark:border-gray-700/50">
        <div className="flex items-start justify-between gap-4 mb-3">
          <Badge variant={badgeVariant}>
            {icon && <span className="text-base">{icon}</span>}
            {badge}
          </Badge>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Calendar className="w-4 h-4" />
            <span className="font-medium">{period}</span>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
          {title}
        </h3>
      </div>

      {/* Card Body */}
      <div className="relative p-6 space-y-4">
        {/* Context */}
        {context && (
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            {context}
          </p>
        )}

        {/* Key Moments */}
        {keyMoments && keyMoments.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
              Key Moments
            </h4>
            <div className="space-y-2">
              {keyMoments.map((moment, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                >
                  <ChevronRight className="w-4 h-4 mt-1 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span className="text-sm leading-relaxed">{moment}</span>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Achievements */}
        {achievements && achievements.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
              Journey
            </h4>
            <div className="space-y-2">
              {achievements.map((achievement, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                >
                  <ChevronRight className="w-4 h-4 mt-1 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span className="text-sm leading-relaxed">{achievement}</span>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Impact */}
        {impact && (
          <div className="p-4 rounded-lg bg-teal-50/50 dark:bg-teal-500/5 border border-teal-200/50 dark:border-teal-500/20">
            <h4 className="text-sm font-semibold text-teal-700 dark:text-teal-400 mb-2 uppercase tracking-wide">
              Impact
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              {impact}
            </p>
          </div>
        )}

        {/* Core Insight */}
        {insight && (
          <div className="p-4 rounded-lg bg-blue-50/50 dark:bg-blue-500/5 border border-blue-200/50 dark:border-blue-500/20">
            <h4 className="text-sm font-semibold text-blue-700 dark:text-blue-400 mb-2 uppercase tracking-wide">
              Core Insight
            </h4>
            <p className="text-sm italic text-gray-700 dark:text-gray-300 leading-relaxed">
              {insight}
            </p>
          </div>
        )}

        {/* Tech Stack */}
        {techStack && techStack.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech, idx) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-3 py-1 text-xs font-medium text-gray-700 bg-gray-100 border border-gray-200 rounded-full dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        )}

        {/* Links */}
        {links && links.length > 0 && (
          <div className="flex flex-wrap gap-3 pt-2">
            {links.map((link, idx) => (
              <motion.a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 rounded-lg transition-colors shadow-md hover:shadow-lg"
              >
                <span>{link.label}</span>
                <ExternalLink className="w-4 h-4" />
              </motion.a>
            ))}
          </div>
        )}
      </div>

      {/* Hover Gradient Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute inset-0 bg-linear-to-t from-teal-500/5 to-transparent dark:from-teal-500/10" />
      </div>
    </motion.div>
  );
}
