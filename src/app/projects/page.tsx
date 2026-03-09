"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Star, Briefcase, X, Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedBackground } from "@/src/components/ui/AnimatedBackground";
import { ExperienceCard, ExperienceCardProps } from "@/src/components/sections/ExperienceCard";

const experiences: ExperienceCardProps[] = [
  {
    title: "30 Days of Co-Creation in Coastal Lampung",
    badge: "Community Impact",
    badgeVariant: "success",
    period: "Jan–Feb 2025",
    icon: "🌊",
    context:
      "Month-long immersion in Teluk Kiluan village through BCA's Genera-Z Berbakti program",
    keyMoments: [
      "Shared pre-dawn fishing routines with elders to understand ocean behavior patterns",
      "Co-designed solutions with villagers on bamboo-floor workshops during monsoon rains",
      "Witnessed children's traditional dance performance on final day — a testament to community spirit",
    ],
    insight:
      "True impact grows when you sit as equals, not as \"helpers.\" Technology means little without empathy at its core.",
    backgroundPattern: "bg-linear-to-br from-blue-400 to-teal-500",
  },
  {
    title: "National Runner-Up | Genera-Z Berbakti BCA 2025",
    badge: "🥈 National Runner-Up (Top 4 of 250+ teams)",
    badgeVariant: "warning",
    period: "Feb 2025",
    icon: "🏆",
    context: "Led Unila team to 2nd place nationally among 98 universities",
    achievements: [
      "Selected from hundreds of proposals for transformative community potential",
      "Executed 30-day field immersion in Teluk Kiluan's coastal ecosystem",
      "Presented human-centered outcomes to BCA/Bakti BCA national judges",
    ],
    impact:
      "Validated that sustainable development thrives at intersection of local wisdom + technical execution",
    techStack: ["IoT systems", "Web development", "Community co-design methodology"],
    backgroundPattern: "bg-linear-to-br from-yellow-400 to-orange-500",
  },
  {
    title: "Tsunami Early-Warning Ecosystem | Teluk Kiluan",
    badge: "🥈 National Runner-Up Project",
    badgeVariant: "info",
    period: "Jan–Feb 2025",
    icon: "🌐",
    context:
      "Remote coastal village lacking affordable tsunami detection infrastructure",
    achievements: [
      "✓ Underwater vibration sensor (piezoelectric + ESP32) for seismic anomaly detection",
      "✓ Real-time web dashboard with SMS-alert integration for low-connectivity areas",
      "✓ Village digital hub + UMKM e-showcase for shellcraft artisans",
    ],
    techStack: ["Python", "IoT (ESP32)", "React", "Firebase", "Next.js"],
    links: [
      {
        label: "Tsunami Monitoring Dashboard",
        url: "https://monitoring.pekontelukkiluan.com",
      },
      {
        label: "Pekon Teluk Kiluan Digital Hub",
        url: "https://pekontelukkiluan.com",
      },
    ],
    backgroundPattern: "bg-linear-to-br from-cyan-400 to-blue-600",
  },
  {
    title: "MEDISCAN.AI | Skin Health Diagnostic Platform",
    badge: "🥉 Bronze Award — iDrive 25 International Exhibition",
    badgeVariant: "warning",
    period: "Mar 2025",
    icon: "🤖",
    context: "Limited dermatological screening access in rural Indonesia",
    achievements: [
      "→ CNN model (MobileNetV2) for preliminary skin lesion analysis via image upload",
      "→ Privacy-first architecture: client-side processing, zero image storage",
      "→ WHO-aligned risk classification with clear \"consult doctor\" guidance",
    ],
    impact:
      "Awarded among 200+ global university teams for ethical AI implementation",
    techStack: ["TensorFlow.js", "React", "Tailwind CSS", "Firebase"],
    backgroundPattern: "bg-linear-to-br from-purple-400 to-pink-500",
  },
  {
    title: "Computer Networks Lab Assistant | Universitas Lampung",
    badge: "Academic Role",
    badgeVariant: "secondary",
    period: "Aug 2024 – Present",
    icon: "🎓",
    achievements: [
      "→ Guide 120+ students in hands-on networking labs (Cisco Packet Tracer, Wireshark)",
      "→ Develop troubleshooting scenarios for TCP/IP, VLAN, and routing protocols",
      "→ Bridge theory-practice gaps through packet analysis workshops",
    ],
    impact:
      "✓ Improved average lab scores by 18% via structured feedback system\n✓ Created reusable lab modules adopted by 3+ teaching assistants",
    techStack: ["Cisco Packet Tracer", "Wireshark", "Python (automation scripts)"],
    backgroundPattern: "bg-linear-to-br from-gray-400 to-slate-600",
  },
];

const allProjects = [
  {
    id: 1,
    title: "Tsunami Monitoring Dashboard",
    description: "Sistem monitoring tsunami real-time menggunakan sensor piezoelectric dan ESP32 untuk deteksi anomali seismik bawah laut.",
    fullDescription: "Sistem monitoring tsunami real-time menggunakan sensor piezoelectric dan ESP32 untuk deteksi anomali seismik bawah laut. Dashboard web terintegrasi dengan SMS alert untuk area dengan konektivitas terbatas di Teluk Kiluan. Project ini dikembangkan sebagai bagian dari program Genera-Z Berbakti BCA 2025 untuk melindungi masyarakat pesisir dari bahaya tsunami.",
    category: "IoT & Web",
    technologies: ["Python", "ESP32", "React", "Firebase", "Next.js", "IoT"],
    image: "bg-linear-to-br from-cyan-600 to-blue-600",
    imagePath: "/images/projects/tsunami-dashboard.jpg",
    rating: 5,
    featured: true,
    link: "https://monitoring.pekontelukkiluan.com",
    github: "#",
  },
  {
    id: 2,
    title: "Pekon Teluk Kiluan Digital Hub",
    description: "Platform digital desa untuk showcase UMKM kerajinan kerang dan informasi pariwisata Teluk Kiluan.",
    fullDescription: "Platform digital desa untuk showcase UMKM kerajinan kerang dan informasi pariwisata Teluk Kiluan. Menghubungkan pengrajin lokal dengan pasar digital sambil melestarikan kearifan lokal masyarakat pesisir. Website ini menampilkan produk-produk kerajinan tangan, informasi wisata, dan kegiatan desa untuk meningkatkan ekonomi lokal.",
    category: "Web Development",
    technologies: ["Next.js", "React", "Tailwind CSS", "Firebase", "CMS"],
    image: "bg-linear-to-br from-teal-600 to-green-600",
    imagePath: "/images/projects/village-hub.jpg",
    rating: 5,
    featured: true,
    link: "https://pekontelukkiluan.com",
    github: "#",
  },
  {
    id: 3,
    title: "SINTAKS - Sistem Penataan Kontak",
    description: "Aplikasi web manajemen kontak modern dengan PHP native dan fitur keamanan lengkap.",
    fullDescription: "Aplikasi web manajemen kontak modern dengan PHP native. Menerapkan best practices form handling, validasi regex, sanitasi XSS, session-based authentication, dan password hashing untuk keamanan maksimal. Fitur lengkap termasuk pencarian advanced, filter kategori, export/import data, dan UI responsive dengan black & white theme yang elegan. System ini dirancang untuk mengelola kontak bisnis dan personal dengan aman dan efisien.",
    category: "Web Development",
    technologies: ["PHP", "MySQL", "CSS", "Session Management", "Security"],
    image: "bg-linear-to-br from-slate-700 to-gray-600",
    imagePath: "/images/projects/sintaks.jpg",
    rating: 4.8,
    featured: false,
    link: "https://lightsalmon-mallard-735558.hostingersite.com/auth/login.php",
    github: "#",
  },
  {
    id: 4,
    title: "SIPADUKA",
    description: "Sistem Informasi Pengelolaan Arsip Digital, Umpan Balik, dan Keuangan Kampus terintegrasi.",
    fullDescription: "Sistem Informasi Pengelolaan Arsip Digital, Umpan Balik, dan Keuangan Kampus. Platform terintegrasi untuk manajemen dokumen, feedback system, dan administrasi keuangan di lingkungan akademik dengan fokus pada efisiensi dan transparansi. Dilengkapi dengan fitur upload dokumen, tracking feedback mahasiswa, laporan keuangan otomatis, dan dashboard analytics untuk memudahkan administrasi kampus.",
    category: "Web Application",
    technologies: ["PHP", "MySQL", "JavaScript", "Bootstrap", "PDF Generator"],
    image: "bg-linear-to-br from-purple-600 to-indigo-600",
    imagePath: "/images/projects/sipaduka.jpg",
    rating: 4.7,
    featured: false,
    link: "https://lavenderblush-cobra-515506.hostingersite.com/",
    github: "#",
  },
];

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
  const [selectedProject, setSelectedProject] = useState<typeof allProjects[0] | null>(null);

  return (
    <>
      <AnimatedBackground />

      {/* Modal for Project Details */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 p-6 flex items-center justify-between z-10">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedProject.title}
                </h2>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                {/* Project Image */}
                <div className="relative w-full h-64 mb-6 rounded-xl overflow-hidden">
                  <Image
                    src={selectedProject.imagePath}
                    alt={selectedProject.title}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      // Fallback to gradient if image not found
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement!.className = `${selectedProject.image} w-full h-full`;
                    }}
                  />
                </div>

                {/* Category & Rating */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 text-sm font-medium text-teal-700 bg-teal-50/80 dark:bg-teal-500/10 dark:text-teal-300 rounded-full">
                    {selectedProject.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(selectedProject.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300 dark:text-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {selectedProject.rating}
                    </span>
                  </div>
                </div>

                {/* Full Description */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Tentang Project
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Teknologi yang Digunakan
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 text-sm font-medium text-teal-700 bg-teal-50/80 dark:bg-teal-500/10 dark:text-teal-300 rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-6 py-3 text-center font-medium text-white bg-linear-to-r from-teal-600 to-teal-700 rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Kunjungi Website
                  </a>
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 text-teal-700 dark:text-teal-400 border-2 border-teal-300 dark:border-teal-500 rounded-lg hover:bg-teal-50 dark:hover:bg-teal-500/10 transition-all flex items-center justify-center gap-2"
                  >
                    <Github className="w-5 h-5" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative min-h-screen py-20 px-4">
        {/* Experience Section */}
        <section className="max-w-7xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-teal-700 rounded-full bg-teal-50/80 dark:bg-teal-500/10 dark:text-teal-300 backdrop-blur-sm border border-teal-200/50 dark:border-teal-500/20 mb-4">
              <Briefcase className="w-4 h-4" />
              My Journey
            </span>
            <h2 className="mb-4 text-4xl font-bold text-transparent md:text-5xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
              Experience & Milestones
            </h2>
            <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
              Five key moments that shaped my approach to technology and human-centered impact
            </p>
          </motion.div>

          <div className="space-y-8">
            {experiences.map((experience, idx) => (
              <ExperienceCard key={idx} {...experience} />
            ))}
          </div>
        </section>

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
              Koleksi project yang menunjukkan kemampuan saya dalam mengembangkan solusi teknologi inovatif
            </p>
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid gap-8 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {allProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  whileHover={{ y: -8 }}
                  onClick={() => setSelectedProject(project)}
                  className="rounded-2xl overflow-hidden bg-white dark:bg-slate-800 shadow-lg hover:shadow-2xl transition-all group cursor-pointer"
                >
                {/* Project Image */}
                <div className="h-48 relative overflow-hidden">
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <Image
                      src={project.imagePath}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        // Fallback to gradient if image not found
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                    {/* Gradient Overlay for better text readability */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />
                  </div>
                  
                  {/* Fallback Gradient (shows if image fails to load) */}
                  <div className={`absolute inset-0 ${project.image}`} style={{ zIndex: -1 }} />
                  
                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 z-10">
                      <Star className="w-3 h-3" />
                      Featured
                    </div>
                  )}
                  
                  {/* Title */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg group-hover:scale-105 transition-transform relative z-10">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <p className="mb-4 text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                    {project.description}
                  </p>

                  {/* View Details Hint */}
                  <div className="mb-3 flex items-center gap-2 text-xs text-teal-600 dark:text-teal-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Info className="w-3 h-3" />
                    <span>Klik untuk lihat detail lengkap</span>
                  </div>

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
