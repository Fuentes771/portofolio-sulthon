"use client";

import { motion } from "framer-motion";
import { AnimatedBackground } from "@/src/components/ui/AnimatedBackground";
import { Timeline } from "@/src/components/ui/Timeline";
import { SkillBar } from "@/src/components/ui/SkillBar";
import { StatCard } from "@/src/components/ui/StatCard";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/Card";
import { ProfileImage } from "@/src/components/ui/ProfileImage";
import { SocialLinks } from "@/src/components/ui/SocialLinks";
import { Briefcase, Code, Heart, Zap, GitBranch, Target, Sparkles, Award, Users } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

export default function AboutPage() {
  const skills = [
    { 
      category: "Core Skills", 
      skills: [
        { name: "Jaringan Komputer", level: 95 },
        { name: "Embedded System", level: 90 },
        { name: "Internet Of Things", level: 88 },
        { name: "Database Management", level: 85 },
        { name: "Analisis Sistem", level: 92 },
      ]
    },
    { 
      category: "Frontend Development", 
      skills: [
        { name: "React", level: 85 },
        { name: "Next.js", level: 82 },
        { name: "TypeScript", level: 80 },
        { name: "Tailwind CSS", level: 88 },
        { name: "Framer Motion", level: 75 },
      ]
    },
    { 
      category: "Development Tools", 
      skills: [
        { name: "Visual Studio Code", level: 90 },
        { name: "Git", level: 92 },
        { name: "Arduino IDE", level: 88 },
        { name: "Figma", level: 85 },
        { name: "Proteus", level: 87 },
      ]
    },
    { 
      category: "Problem Solving & Design", 
      skills: [
        { name: "UI/UX Design", level: 85 },
        { name: "Problem Solving", level: 93 },
        { name: "Analisis Sistem", level: 90 },
        { name: "Communication", level: 88 },
        { name: "Team Collaboration", level: 87 },
      ]
    },
  ];

  const timelineEvents = [
    {
      year: "2023",
      title: "Memulai Kuliah",
      description: "Memulai perjalanan di Teknik Informatika, mempelajari dasar-dasar pemrograman dan konsep networking",
      icon: <GitBranch className="w-8 h-8" />,
    },
    {
      year: "2024",
      title: "Eksplorasi Embedded Systems",
      description: "Mendalami Arduino, IoT, dan sistem embedded. Mulai mengerjakan project-project berbasis microcontroller",
      icon: <Code className="w-8 h-8" />,
    },
    {
      year: "2025",
      title: "Fokus Jaringan Komputer",
      description: "Memperdalam ilmu networking, Cisco Packet Tracer, dan infrastruktur jaringan. Mengikuti berbagai kompetisi",
      icon: <Briefcase className="w-8 h-8" />,
    },
    {
      year: "2026-Present",
      title: "Project & Innovation",
      description: "Mengintegrasikan IoT dengan networking, mengembangkan solusi smart system, dan terus belajar teknologi terbaru",
      icon: <Sparkles className="w-8 h-8" />,
    },
  ];

  return (
    <>
      <AnimatedBackground />

      <div className="relative px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <h1 className="mb-4 text-5xl font-bold text-transparent md:text-6xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
              Tentang Saya
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">Perjalanan sebagai mahasiswa Teknik Informatika yang passionate terhadap teknologi</p>
          </motion.div>

          {/* About Me Section */}
          <div className="grid gap-12 mb-20 md:grid-cols-3">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center md:col-span-1"
            >
              <div className="w-full max-w-xs aspect-3/4">
                <ProfileImage
                  src="/images/profile/profile.jpg"
                  alt="M Sulthon Alfarizky - Teknik Informatika"
                  name="M Sulthon Alfarizky"
                  title="Teknik Informatika"
                />
              </div>
            </motion.div>

            {/* About Me Text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="md:col-span-2"
            >
              <Card hover className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="w-5 h-5 text-teal-600" />
                    Tentang Saya
                  </CardTitle>
                  <CardDescription>Mahasiswa Teknik Informatika & Tech Enthusiast</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                    Saya adalah mahasiswa Teknik Informatika dengan passion tinggi terhadap teknologi networking, embedded systems, dan Internet of Things. Dengan pengalaman dalam berbagai project akademis dan personal, saya terus mengembangkan kemampuan teknis dalam bidang jaringan komputer dan sistem embedded.
                  </p>
                  <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                    Fokus saya adalah merancang dan membangun solusi teknologi yang inovatif, khususnya dalam bidang IoT, network infrastructure, dan pengembangan aplikasi. Saya percaya bahwa kombinasi antara pengetahuan teoretis dan praktik hands-on adalah kunci untuk menciptakan solusi teknologi yang efektif.
                  </p>
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                    <p className="mb-3 text-sm font-medium text-gray-600 dark:text-gray-400">Connect with me</p>
                    <SocialLinks direction="horizontal" size="md" animated />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6 mb-20 md:grid-cols-4"
          >
            <StatCard
              icon={<Award />}
              title="Semester"
              value="6+"
              subtitle="Academic Journey"
              highlighted
            />
            <StatCard
              icon={<Code />}
              title="Projects"
              value="10+"
              subtitle="Completed"
            />
            <StatCard
              icon={<Zap />}
              title="Learning Hours"
              value="500+"
              subtitle="Total Practice"
            />
            <StatCard
              icon={<Users />}
              title="Tech Skills"
              value="12+"
              subtitle="Mastered"
            />
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <SectionHeader
              tag="Perjalanan Saya"
              title="Timeline Akademik"
              subtitle="Perjalanan belajar dari dasar hingga spesialisasi networking & IoT"
              icon={<Target className="w-4 h-4" />}
            />

            <div className="mt-16">
              <Timeline events={timelineEvents} />
            </div>
          </motion.div>

          {/* Skills Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <SectionHeader
              tag="Keahlian"
              title="Kompetensi Teknis"
              subtitle="Skills yang telah saya pelajari dan kembangkan"
              icon={<Sparkles className="w-4 h-4" />}
            />

            <div className="grid gap-12 mt-16 md:grid-cols-2">
              {skills.map((skillGroup, idx) => (
                <Card key={idx} className="p-8">
                  <h3 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">
                    {skillGroup.category}
                  </h3>
                  <div className="space-y-6">
                    {skillGroup.skills.map((skill) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        color={idx === 0 ? "from-teal-600 to-cyan-700" : idx === 1 ? "from-blue-600 to-indigo-700" : idx === 2 ? "from-purple-600 to-pink-700" : "from-emerald-600 to-green-700"}
                      />
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
