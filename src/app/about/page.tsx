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
    { category: "Frontend Development", items: [95, 92, 90, 88, 85] },
    { category: "Backend Development", items: [85, 82, 80, 78, 75] },
    { category: "UI/UX Design", items: [88, 85, 83, 80, 78] },
    { category: "Problem Solving", items: [92, 90, 88, 85, 82] },
  ];

  const timelineEvents = [
    {
      year: "2020",
      title: "Memulai Journey",
      description: "Memulai belajar programming dengan passion tinggi, mulai dari HTML, CSS, dan JavaScript dasar",
      icon: <GitBranch className="w-8 h-8" />,
    },
    {
      year: "2021",
      title: "Full Stack Mastery",
      description: "Mendalami React, Node.js, dan database. Mulai mengerjakan project-project professional",
      icon: <Code className="w-8 h-8" />,
    },
    {
      year: "2022",
      title: "Professional Development",
      description: "Bekerja pada project commercial skala menengah, kolaborasi dengan tim, dan leadership",
      icon: <Briefcase className="w-8 h-8" />,
    },
    {
      year: "2023-Present",
      title: "Continuous Innovation",
      description: "Fokus pada technologies terbaru, mentoring, dan membangun solusi inovatif untuk klien",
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
            <p className="text-lg text-gray-600 dark:text-gray-400">Mengenal lebih dekat perjalanan saya sebagai developer profesional</p>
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
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop"
                  alt="Profile Photo"
                  name="Sulthon"
                  title="Full Stack Developer"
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
                  <CardDescription>Developer dan creative thinker</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                    Saya adalah seorang developer berpengalaman dengan passion tinggi terhadap teknologi dan inovasi. Sejak memulai perjalanan coding, saya telah mengembangkan keahlian kuat dalam full-stack development.
                  </p>
                  <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                    Fokus saya adalah menciptakan solusi web yang tidak hanya fungsional, tetapi juga indah dan memberikan pengalaman terbaik bagi pengguna. Saya percaya bahwa kualitas code dan UX adalah kunci kesuksesan.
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
              title="Experience"
              value="3+"
              subtitle="Years in Development"
              highlighted
            />
            <StatCard
              icon={<Code />}
              title="Projects"
              value="15+"
              subtitle="Successfully Delivered"
            />
            <StatCard
              icon={<Users />}
              title="Happy Clients"
              value="8+"
              subtitle="Trusted Partners"
            />
            <StatCard
              icon={<Zap />}
              title="Technologies"
              value="15+"
              subtitle="Tech Stack Mastery"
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
              title="Timeline Profesional"
              subtitle="Evolusi dari learner menjadi professional developer"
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
              subtitle="Skills yang telah saya kuasai dengan sempurna"
              icon={<Sparkles className="w-4 h-4" />}
            />

            <div className="grid gap-12 mt-16 md:grid-cols-2">
              {skills.map((skillGroup, idx) => (
                <Card key={idx} className="p-8">
                  <h3 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">
                    {skillGroup.category}
                  </h3>
                  <div className="space-y-6">
                    {["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"].map((skill, i) => (
                      <SkillBar
                        key={skill}
                        name={skill}
                        level={skillGroup.items[i]}
                        color={idx === 0 ? "from-blue-600 to-blue-700" : idx === 1 ? "from-purple-600 to-purple-700" : idx === 2 ? "from-pink-600 to-pink-700" : "from-emerald-600 to-emerald-700"}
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
