"use client";

import { motion } from "framer-motion";
import { AnimatedBackground } from "@/src/components/ui/AnimatedBackground";
import { StatCard } from "@/src/components/ui/StatCard";
import { ServiceCard } from "@/src/components/ui/ServiceCard";
import { TestimonialCard } from "@/src/components/ui/TestimonialCard";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { SkillsGraph } from "@/src/components/ui/SkillsGraph";
import { ParallaxSection, ParallaxBackground } from "@/src/components/ui/ParallaxSection";
import { AnimatedButton, AnimatedText, AnimatedCard, AnimatedIcon, Tooltip } from "@/src/components/ui/MicroInteractions";
import { 
  ArrowDown, Github, Linkedin, Mail, ExternalLink, Code2, Zap, Globe,
  Briefcase, Award, Users, TrendingUp, Coffee, Star, Rocket, Target,
  Sparkles, Lightbulb, Shield, Zap as ZapIcon, BarChart3, Megaphone,
  CheckCircle, ChevronRight
} from "lucide-react";
import Link from "next/link";
import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const featureVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
};

interface InViewOptions {
  threshold: number;
}

export default function HomePage() {
  const { ref: aboutRef, inView: aboutInView } = useInView({ threshold: 0.2 });
  const { ref: skillsRef, inView: skillsInView } = useInView({ threshold: 0.2 });
  const { ref: statsRef, inView: statsInView } = useInView({ threshold: 0.3 });

  const stats = [
    { label: "Projects Completed", value: 15, icon: Code2 },
    { label: "Happy Clients", value: 8, icon: Users },
    { label: "Technologies", value: 12, icon: Zap },
    { label: "Years Experience", value: 3, icon: Award },
  ];

  const skills = [
    { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Shadcn/UI"], level: 95 },
    { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST API", "GraphQL"], level: 85 },
    { category: "Tools", items: ["Git", "Docker", "Figma", "VS Code", "Webpack", "CI/CD"], level: 80 },
    { category: "Soft Skills", items: ["Problem Solving", "Team Lead", "Communication", "UI/UX Design", "Project Management"], level: 90 },
  ];

  const features = [
    {
      icon: Rocket,
      title: "Performance First",
      description: "Lightning-fast load times and optimized rendering for the best user experience",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Target,
      title: "User Focused",
      description: "Every design decision is made with the user in mind for maximum engagement",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Globe,
      title: "Fully Responsive",
      description: "Beautiful on every device, from mobile to desktop with perfect adaptability",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Zap,
      title: "Modern Stack",
      description: "Built with cutting-edge technologies and best practices in web development",
      color: "from-orange-500 to-red-500",
    },
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with payment integration and admin dashboard",
      tech: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
      image: "bg-gradient-to-br from-blue-600 to-blue-400",
      link: "#",
    },
    {
      title: "Task Management App",
      description: "Real-time task collaboration app with drag-and-drop functionality",
      tech: ["React", "Firebase", "TypeScript", "Framer Motion"],
      image: "bg-gradient-to-br from-purple-600 to-purple-400",
      link: "#",
    },
    {
      title: "Analytics Dashboard",
      description: "Interactive analytics dashboard with real-time data visualization",
      tech: ["Next.js", "Chart.js", "Node.js", "MongoDB"],
      image: "bg-gradient-to-br from-green-600 to-green-400",
      link: "#",
    },
  ];

  return (
    <>
      <AnimatedBackground />

      <div className="relative">
        {/* Hero Section */}
        <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 flex flex-col items-center justify-center max-w-4xl text-center"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-teal-700 rounded-full bg-teal-50/80 dark:bg-teal-500/10 dark:text-teal-300 backdrop-blur-sm border border-teal-200/50 dark:border-teal-500/20">
                <Star className="w-4 h-4" />
                Welcome to my creative space
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mb-6 text-5xl font-bold leading-tight md:text-7xl text-transparent bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text animate-title"
            >
              Halo, saya adalah <br /> Developer Kreatif
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="max-w-2xl mb-8 text-lg leading-relaxed text-gray-700 md:text-xl dark:text-gray-300"
            >
              Saya menciptakan pengalaman web yang{" "}
              <span className="font-bold text-teal-700 dark:text-teal-300">mengesankan</span>,{" "}
              <span className="font-bold text-teal-600 dark:text-teal-300">interaktif</span>, dan{" "}
              <span className="font-bold text-teal-700 dark:text-teal-300">inovatif</span> dengan teknologi modern.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="w-32 h-1 mb-8 rounded-full bg-linear-to-r from-teal-600 via-teal-500 to-teal-600"
            />

            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row mb-12"
            >
              <Link href="/projects">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 25px rgba(20, 184, 166, 0.2)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 font-semibold text-white transition-all rounded-xl shadow-lg bg-linear-to-r from-teal-600 to-teal-700 hover:shadow-xl flex items-center gap-2"
                >
                  Lihat Proyekku
                  <ExternalLink className="w-4 h-4" />
                </motion.button>
              </Link>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const element = document.getElementById("about");
                  element?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-8 py-3 font-semibold text-teal-700 transition-all border-2 border-teal-300 rounded-xl dark:text-teal-300 dark:border-teal-400/50 hover:bg-teal-50 dark:hover:bg-teal-500/5"
              >
                Tentang Saya
              </motion.button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex justify-center gap-4 mt-8"
            >
              {[
                { icon: Github, href: "#", label: "GitHub", value: 1 },
                { icon: Linkedin, href: "https://linkedin.com/in/m-sulthon-alfarizky-630622174", label: "LinkedIn", value: 1 },
                { icon: Mail, href: "mailto:sulthon.alfarizky@email.com", label: "Email", value: 2 },
              ].map((social, idx) => (
                <Tooltip key={idx} content={social.label}>
                  <motion.a
                    href={social.href}
                    whileHover={{ scale: 1.15, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 transition-all rounded-full text-slate-600 bg-slate-100/80 dark:bg-slate-800/50 dark:text-slate-300 hover:bg-teal-600 hover:text-white dark:hover:bg-teal-600"
                    data-egg="fibonacci"
                    data-value={social.value}
                  >
                    <AnimatedIcon icon={social.icon} size={20} />
                  </motion.a>
                </Tooltip>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute z-10 -translate-x-1/2 bottom-10 left-1/2"
          >
            <ArrowDown className="w-6 h-6 text-teal-600 dark:text-teal-400 animate-bounce opacity-70" />
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="relative px-4 py-20 bg-linear-to-b from-transparent via-slate-50/3 to-transparent dark:via-slate-950/3">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="mb-16 text-center"
            >
              <h2 className="mb-4 text-4xl font-bold text-transparent md:text-5xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
                Mengapa Memilih Saya?
              </h2>
              <p className="text-gray-600 dark:text-gray-400">Kualitas, inovasi, dan dedikasi dalam setiap project</p>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-2">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  variants={featureVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="p-6 rounded-2xl bg-white border border-slate-200 dark:bg-slate-800/50 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className={`p-3 rounded-lg bg-linear-to-br ${feature.color} w-fit mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Parallax Demo Section */}
        <ParallaxBackground bgClassName="bg-teal-50 dark:bg-slate-900/50" speed={0.2}>
          <section className="relative px-4 py-24">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="mb-4 text-4xl font-bold text-transparent md:text-5xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
                  Parallax Effect Demo
                </h2>
                <p className="text-gray-600 dark:text-gray-400">Scroll to see the parallax effect in action</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <ParallaxSection direction="up" speed={0.5} className="h-64">
                  <div className="h-full w-full bg-linear-to-br from-teal-500 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-xl p-6 text-center">
                    Parallax Up Effect
                  </div>
                </ParallaxSection>
                
                <ParallaxSection direction="down" speed={0.3} className="h-64">
                  <div className="h-full w-full bg-linear-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold text-xl p-6 text-center">
                    Parallax Down Effect
                  </div>
                </ParallaxSection>
                
                <ParallaxSection direction="left" speed={0.4} className="h-64">
                  <div className="h-full w-full bg-linear-to-br from-amber-500 to-red-500 rounded-lg flex items-center justify-center text-white font-bold text-xl p-6 text-center">
                    Parallax Left Effect
                  </div>
                </ParallaxSection>
              </div>
            </div>
          </section>
        </ParallaxBackground>
        
        {/* Projects Preview Section */}
        <section className="relative px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="mb-16 text-center"
            >
              <h2 className="mb-4 text-4xl font-bold text-transparent md:text-5xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
                Project Terbaru
              </h2>
              <p className="text-gray-600 dark:text-gray-400">Koleksi project yang telah saya kerjakan dengan dedikasi penuh</p>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-3">
              {projects.map((project, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="rounded-2xl overflow-hidden bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className={`h-48 ${project.image} flex items-end justify-start p-6`}>
                    <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                  </div>
                  <div className="p-6">
                    <p className="mb-4 text-gray-600 dark:text-gray-400">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="px-3 py-1 text-xs font-medium text-teal-700 bg-teal-50/80 dark:bg-teal-500/10 dark:text-teal-300 rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link href={project.link}>
                      <motion.button
                        whileHover={{ x: 4 }}
                        className="text-teal-700 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 font-medium flex items-center gap-2 transition-colors"
                      >
                        Lihat Lebih Lanjut <ExternalLink className="w-4 h-4" />
                      </motion.button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Link href="/projects">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="px-8 py-3 font-semibold text-white bg-linear-to-r from-teal-600 to-teal-700 rounded-xl hover:shadow-lg transition-all"
                >
                  Lihat Semua Project
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section ref={statsRef} className="relative px-4 py-20 bg-linear-to-b from-transparent via-slate-50/3 to-transparent dark:via-slate-950/3">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="mb-16 text-center"
            >
              <h2 className="mb-4 text-4xl font-bold text-transparent md:text-5xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
                Pencapaian
              </h2>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-teal-600 to-teal-700 mb-4 mx-auto">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <motion.h3
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 + 0.3 }}
                    className="text-4xl font-bold text-slate-900 dark:text-white mb-2"
                  >
                    {statsInView ? stat.value : 0}+
                  </motion.h3>
                  <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section ref={skillsRef} className="relative px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="mb-16 text-center"
            >
              <h2 className="mb-4 text-4xl font-bold text-transparent md:text-5xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
                Keahlian
              </h2>
              <p className="text-gray-600 dark:text-gray-400">Teknologi dan tools yang saya kuasai dengan sempurna</p>
            </motion.div>

            {/* Interactive Skills Graph */}
            <SkillsGraph 
              skills={[
                { name: "React", level: 95, category: "Frontend", color: "from-teal-500 to-blue-500" },
                { name: "Next.js", level: 90, category: "Frontend", color: "from-teal-500 to-blue-500" },
                { name: "TypeScript", level: 85, category: "Frontend", color: "from-teal-500 to-blue-500" },
                { name: "Tailwind CSS", level: 95, category: "Frontend", color: "from-teal-500 to-blue-500" },
                { name: "Node.js", level: 85, category: "Backend", color: "from-purple-500 to-pink-500" },
                { name: "Express", level: 80, category: "Backend", color: "from-purple-500 to-pink-500" },
                { name: "PostgreSQL", level: 75, category: "Backend", color: "from-purple-500 to-pink-500" },
                { name: "MongoDB", level: 80, category: "Backend", color: "from-purple-500 to-pink-500" },
                { name: "Git", level: 90, category: "Tools", color: "from-amber-500 to-red-500" },
                { name: "Docker", level: 75, category: "Tools", color: "from-amber-500 to-red-500" },
                { name: "Figma", level: 85, category: "Tools", color: "from-amber-500 to-red-500" },
                { name: "Problem Solving", level: 90, category: "Soft Skills", color: "from-emerald-500 to-teal-500" },
                { name: "Communication", level: 85, category: "Soft Skills", color: "from-emerald-500 to-teal-500" },
                { name: "UI/UX Design", level: 80, category: "Soft Skills", color: "from-emerald-500 to-teal-500" },
              ]}
              className="mt-8"
            />
          </div>
        </section>

        {/* Micro Interactions Demo Section */}
        <section className="relative px-4 py-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4 text-4xl font-bold text-transparent md:text-5xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
                Micro Interactions
              </h2>
              <p className="text-gray-600 dark:text-gray-400">Small animations that enhance user experience</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Interactive Buttons</h3>
                <div className="flex flex-wrap gap-4">
                  <AnimatedButton variant="primary">Primary</AnimatedButton>
                  <AnimatedButton variant="secondary">Secondary</AnimatedButton>
                  <AnimatedButton variant="outline">Outline</AnimatedButton>
                  <AnimatedButton variant="ghost">Ghost</AnimatedButton>
                </div>
              </div>
              
              <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Animated Text</h3>
                <div className="space-y-4">
                  <AnimatedText className="text-2xl font-bold text-slate-900 dark:text-white">Hover over me!</AnimatedText>
                  <AnimatedText className="text-lg text-slate-700 dark:text-slate-300">Each letter animates individually</AnimatedText>
                </div>
              </div>
              
              <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Tooltips</h3>
                <div className="flex flex-wrap gap-6 items-center">
                  <Tooltip content="Top tooltip" position="top">
                    <AnimatedButton variant="secondary">Hover Me (Top)</AnimatedButton>
                  </Tooltip>
                  
                  <Tooltip content="Bottom tooltip" position="bottom">
                    <AnimatedButton variant="secondary">Hover Me (Bottom)</AnimatedButton>
                  </Tooltip>
                  
                  <Tooltip content="Left tooltip" position="left">
                    <AnimatedButton variant="secondary">Hover Me (Left)</AnimatedButton>
                  </Tooltip>
                  
                  <Tooltip content="Right tooltip" position="right">
                    <AnimatedButton variant="secondary">Hover Me (Right)</AnimatedButton>
                  </Tooltip>
                </div>
              </div>
              
              <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Animated Cards</h3>
                <div className="grid grid-cols-2 gap-4">
                  <AnimatedCard className="p-4 text-center">
                    <p className="font-medium text-slate-900 dark:text-white">Hover me!</p>
                  </AnimatedCard>
                  
                  <AnimatedCard className="p-4 text-center">
                    <p className="font-medium text-slate-900 dark:text-white">Me too!</p>
                  </AnimatedCard>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="relative px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              tag="Layanan Profesional"
              title="Solusi Web Lengkap"
              subtitle="Dari konsep hingga deployment, saya siap membantu Anda"
              icon={<Sparkles className="w-4 h-4" />}
            />

            <div className="grid gap-8 md:grid-cols-3 mt-16">
              <ServiceCard
                icon={<Code2 className="w-8 h-8" />}
                title="Web Development"
                description="Membangun website modern yang responsif dan performant dengan teknologi terkini"
                features={["React & Next.js", "Tailwind CSS", "TypeScript", "API Integration"]}
                color="from-blue-600 to-blue-700"
              />

              <ServiceCard
                icon={<Lightbulb className="w-8 h-8" />}
                title="UI/UX Design"
                description="Desain antarmuka yang indah dan intuitif dengan fokus pada user experience"
                features={["Figma Design", "Prototyping", "User Research", "Design System"]}
                color="from-purple-600 to-purple-700"
                highlighted
              />

              <ServiceCard
                icon={<BarChart3 className="w-8 h-8" />}
                title="Optimasi & Maintenance"
                description="Memastikan website Anda selalu optimal, aman, dan up-to-date"
                features={["Performance Tuning", "SEO Optimization", "Security Audit", "Updates & Support"]}
                color="from-emerald-600 to-emerald-700"
              />
            </div>
          </div>
        </section>

        {/* Technologies Section */}
        <section className="relative px-4 py-20 bg-linear-to-b from-transparent via-slate-50/3 to-transparent dark:via-slate-950/3">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              tag="Tech Stack"
              title="Teknologi yang Saya Gunakan"
              subtitle="Tools dan framework favorit untuk membangun solusi terbaik"
              icon={<ZapIcon className="w-4 h-4" />}
            />

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mt-16">
              {[
                { name: "Frontend", techs: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
                { name: "Backend", techs: ["Node.js", "Express", "PostgreSQL", "MongoDB", "GraphQL"] },
                { name: "Tools & DevOps", techs: ["Git", "Docker", "GitHub Actions", "Vercel", "AWS"] },
                { name: "Design & UI", techs: ["Figma", "Shadcn/UI", "Radix UI", "Responsive Design", "Animations"] },
              ].map((category, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <h4 className="font-bold text-slate-900 dark:text-white mb-4 text-lg">{category.name}</h4>
                  <div className="space-y-2">
                    {category.techs.map((tech, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-center gap-2 text-gray-600 dark:text-gray-400"
                      >
                        <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                        {tech}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="relative px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              tag="Testimoni"
              title="Kata Klien Tentang Saya"
              subtitle="Kepuasan klien adalah prioritas utama saya"
              icon={<Star className="w-4 h-4" />}
            />

            <div className="grid gap-8 md:grid-cols-3 mt-16">
              <TestimonialCard
                name="Budi Santoso"
                role="CEO"
                company="Tech Startup"
                content="Sulthon sangat profesional dan responsif dalam mengerjakan project. Hasilnya melebihi ekspektasi dengan timeline yang tepat."
                rating={5}
              />

              <TestimonialCard
                name="Siti Nurhaliza"
                role="Product Manager"
                company="E-Commerce Brand"
                content="Website yang dibangun sangat user-friendly dan performa luar biasa. Customer engagement meningkat signifikan setelah redesign."
                rating={5}
              />

              <TestimonialCard
                name="Reza Wijaya"
                role="Founder"
                company="Digital Agency"
                content="Kolaborasi yang sangat smooth. Sulthon tidak hanya developer, tapi juga memberikan masukan berharga untuk UX/UI."
                rating={4.5}
              />
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="relative px-4 py-20 bg-linear-to-b from-transparent via-slate-50/3 to-transparent dark:via-slate-950/3">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              tag="Metodologi"
              title="Proses Kerja Saya"
              subtitle="Langkah-langkah sistematis untuk hasil maksimal"
              icon={<TrendingUp className="w-4 h-4" />}
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-16">
              {[
                { 
                  step: "01", 
                  title: "Konsultasi", 
                  description: "Diskusi mendalam tentang kebutuhan, target, dan visi project Anda"
                },
                { 
                  step: "02", 
                  title: "Perencanaan", 
                  description: "Membuat roadmap, wireframe, dan dokumentasi project yang detail"
                },
                { 
                  step: "03", 
                  title: "Pengembangan", 
                  description: "Coding berkualitas tinggi dengan best practices dan clean code"
                },
                { 
                  step: "04", 
                  title: "Testing & Deploy", 
                  description: "QA menyeluruh dan deployment ke production dengan monitoring"
                },
              ].map((process, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="relative"
                >
                  <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 h-full">
                    <div className="text-4xl font-bold text-teal-600 dark:text-teal-400 mb-2">
                      {process.step}
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {process.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {process.description}
                    </p>
                  </div>

                  {idx < 3 && (
                    <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                      <ChevronRight className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative px-4 py-20 bg-linear-to-r from-teal-600 via-teal-700 to-teal-600 dark:from-teal-900 dark:via-teal-900 dark:to-teal-900">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
                Mari Bermitra Bersama
              </h2>
              <p className="mb-8 text-lg text-teal-100">
                Siap mengubah ide Anda menjadi kenyataan dengan solusi web yang inovatif dan profesional
              </p>
              <Link href="/contact">
                <Button variant="primary" size="lg">
                  Hubungi Saya Sekarang
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
