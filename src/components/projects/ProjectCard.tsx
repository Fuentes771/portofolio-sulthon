"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  link?: string;
  github?: string;
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ 
        y: -15,
        transition: { duration: 0.2, ease: "easeOut" }
      }}
      className="relative overflow-hidden transition-all bg-white border border-gray-200 shadow-lg cursor-pointer dark:bg-gray-800 rounded-2xl dark:border-gray-700 hover:shadow-2xl group"
    >
      <div className="relative h-48 overflow-hidden bg-linear-to-br from-blue-400 to-purple-500">
        {project.image ? (
          <img src={project.image} alt={project.title} className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110" />
        ) : (
          <div className="flex items-center justify-center w-full h-full">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="text-5xl text-white opacity-20"
            >
              💻
            </motion.div>
          </div>
        )}
        <div className="absolute inset-0 transition-all duration-300 bg-linear-gradient-to-b from-transparent to-black/20 group-hover:to-black/40" />
      </div>

      <div className="relative p-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="mb-3 text-2xl font-bold text-gray-900 transition-colors dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
            {project.title}
          </h3>
        </motion.div>

        <p className="mb-4 leading-relaxed text-gray-700 dark:text-gray-300">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag, index) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1 }}
              className="px-3 py-1 text-xs font-medium text-blue-700 bg-blue-100 border border-blue-200 rounded-full dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        <motion.div
          className="flex gap-3 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
          initial={{ y: 10 }}
          whileHover={{ y: 0 }}
        >
          {project.link && (
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 font-semibold text-white transition-colors bg-blue-500 rounded-lg hover:bg-blue-600"
            >
              <span>Visit</span>
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          )}

          {project.github && (
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 font-semibold text-gray-700 transition-colors border-2 border-gray-300 rounded-lg dark:border-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <span>Code</span>
              <Github className="w-4 h-4" />
            </motion.a>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}