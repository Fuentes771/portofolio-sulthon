"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ExternalLink, Github, Star } from "lucide-react";
import Link from "next/link";
import { AnimatedBackground } from "@/src/components/ui/AnimatedBackground";

const allProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution dengan integrasi payment gateway, inventory management, dan admin dashboard yang komprehensif.",
    category: "Full Stack",
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Tailwind CSS", "Prisma"],
    image: "bg-gradient-to-br from-blue-600 to-blue-400",
    rating: 5,
    featured: true,
    link: "https://ecommerce-platform-demo.vercel.app",
    github: "https://github.com/yourusername/ecommerce-platform",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Real-time task collaboration app dengan drag-and-drop, commenting system, dan team workspace management.",
    category: "Frontend",
    technologies: ["React", "Firebase", "TypeScript", "Framer Motion", "Tailwind CSS"],
    image: "bg-gradient-to-br from-purple-600 to-purple-400",
    rating: 5,
    featured: true,
    link: "https://taskmanager-app-demo.vercel.app",
    github: "https://github.com/yourusername/task-management-app",
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    description: "Interactive analytics dashboard dengan real-time data visualization dan customizable reports generation.",
    category: "Full Stack",
    technologies: ["Next.js", "Chart.js", "Node.js", "MongoDB", "Redux"],
    image: "bg-gradient-to-br from-green-600 to-green-400",
    rating: 4.5,
    featured: true,
    link: "https://analytics-dashboard-demo.vercel.app",
    github: "https://github.com/yourusername/analytics-dashboard",
  },
  {
    id: 4,
    title: "Social Media Feed",
    description: "Social media platform dengan infinite scroll, real-time notifications, dan comment threading.",
    category: "Frontend",
    technologies: ["React", "GraphQL", "Apollo Client", "WebSocket"],
    image: "bg-gradient-to-br from-pink-600 to-pink-400",
    rating: 4.8,
    link: "https://social-feed-demo.vercel.app",
    github: "https://github.com/yourusername/social-media-feed",
  },
  {
    id: 5,
    title: "Content Management System",
    description: "Headless CMS dengan rich text editor, media management, dan REST API untuk content delivery.",
    category: "Backend",
    technologies: ["Node.js", "Express", "MongoDB", "GraphQL", "Docker"],
    image: "bg-gradient-to-br from-orange-600 to-orange-400",
    rating: 4.7,
    link: "https://cms-platform-docs.vercel.app",
    github: "https://github.com/yourusername/headless-cms",
  },
  {
    id: 6,
    title: "Mobile App - Flutter",
    description: "Cross-platform mobile application dengan offline support dan native performance.",
    category: "Mobile",
    technologies: ["Flutter", "Dart", "Firebase", "REST API"],
    image: "bg-gradient-to-br from-cyan-600 to-cyan-400",
    rating: 4.5,
    link: "https://play.google.com/store/apps/details?id=com.example.app",
    github: "https://github.com/yourusername/flutter-mobile-app",
  },
];

const categories = ["All", "Full Stack", "Frontend", "Backend", "Mobile"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All"
    ? allProjects
    : allProjects.filter((project) => project.category === activeCategory);

  return (
    <>
      <AnimatedBackground />

      <div className="relative min-h-screen py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-teal-700 rounded-full bg-teal-50/80 dark:bg-teal-500/10 dark:text-teal-300 backdrop-blur-sm border border-teal-200/50 dark:border-teal-500/20 mb-4">
              <Star className="w-4 h-4" />
              Karya Terbaik Saya
            </span>
            <h1 className="mb-4 text-5xl font-bold text-transparent md:text-6xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
              Portofolio Project
            </h1>
            <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
              Koleksi lengkap project yang menunjukkan skill dan pengalaman saya dalam mengembangkan solusi web yang inovatif
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-3 mb-16"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-linear-to-r from-teal-600 to-teal-700 text-white shadow-lg"
                    : "bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border border-slate-200 dark:border-slate-700 hover:border-teal-300 dark:hover:border-teal-500"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  whileHover={{ y: -8 }}
                  className="rounded-2xl overflow-hidden bg-white dark:bg-slate-800 shadow-lg hover:shadow-2xl transition-all group"
                >
                {/* Project Image */}
                <div className={`h-48 ${project.image} flex items-end justify-start p-6 relative overflow-hidden`}>
                  {project.featured && (
                    <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      Featured
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg group-hover:scale-105 transition-transform">
                    {project.title}
                  </h3>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <p className="mb-4 text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                    {project.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(project.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300 dark:text-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {project.rating}
                    </span>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium text-teal-700 bg-teal-50/80 dark:bg-teal-500/10 dark:text-teal-300 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-400">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      className="flex-1 px-4 py-2 text-sm font-medium text-white bg-linear-to-r from-teal-600 to-teal-700 rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Project
                    </motion.a>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      className="px-4 py-2 text-teal-700 dark:text-teal-400 border border-teal-300 dark:border-teal-500 rounded-lg hover:bg-teal-50 dark:hover:bg-teal-500/10 transition-all flex items-center justify-center"
                      title="View GitHub Repository"
                    >
                      <Github className="w-5 h-5" />
                    </motion.a>
                  </div>
                </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Tidak ada project dalam kategori ini. Silakan coba kategori lain.
              </p>
            </motion.div>
          )}

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mt-20 text-center p-8 rounded-2xl bg-linear-to-r from-teal-600 via-teal-700 to-teal-600"
          >
            <h2 className="mb-3 text-3xl font-bold text-white">
              Ada project yang ingin dikerjakan?
            </h2>
            <p className="mb-6 text-teal-100 max-w-2xl mx-auto">
              Mari kita diskusikan ide Anda dan wujudkan menjadi solusi web yang luar biasa
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-8 py-3 font-semibold text-teal-700 bg-white rounded-xl hover:bg-teal-50 transition-all"
              >
                Mulai Project Baru
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  );
}
