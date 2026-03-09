"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart } from "lucide-react";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/Fuentes771", color: "hover:text-gray-700 dark:hover:text-gray-300" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/m-sulthon-alfarizky-630622174/", color: "hover:text-blue-600 dark:hover:text-blue-400" },
    { icon: Mail, label: "Email", href: "mailto:sulthon.alfarizky@email.com", color: "hover:text-red-600 dark:hover:text-red-400" },
  ];

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <footer className="relative overflow-hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-30 dark:opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 dark:bg-teal-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 dark:bg-blue-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-12 mb-12 md:grid-cols-3"
          >
            {/* Brand Section */}
            <motion.div variants={itemVariants} className="md:col-span-1">
              <div className="mb-4">
                <h3 className="mb-2 text-3xl font-bold bg-linear-to-r from-teal-600 via-teal-500 to-blue-600 dark:from-teal-400 dark:via-teal-300 dark:to-blue-400 bg-clip-text text-transparent">
                  M Sulthon Alfarizky
                </h3>
                <p className="text-sm font-semibold text-teal-600 dark:text-teal-400">
                  Teknik Informatika
                </p>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                Mahasiswa Teknik Informatika yang passionate dalam networking, embedded systems, dan pengembangan solusi IoT inovatif.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-3 rounded-xl bg-white dark:bg-slate-800 shadow-md hover:shadow-xl border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 transition-all ${social.color}`}
                    title={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants}>
              <h4 className="mb-6 text-lg font-bold bg-linear-to-r from-teal-600 to-blue-600 dark:from-teal-400 dark:to-blue-400 bg-clip-text text-transparent flex items-center gap-2">
                <div className="w-1 h-6 bg-teal-600 dark:bg-teal-400 rounded-full"></div>
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-700 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 bg-teal-500 dark:bg-teal-400 rounded-full group-hover:w-2 group-hover:h-2 transition-all"></span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants}>
              <h4 className="mb-6 text-lg font-bold bg-linear-to-r from-teal-600 to-blue-600 dark:from-teal-400 dark:to-blue-400 bg-clip-text text-transparent flex items-center gap-2">
                <div className="w-1 h-6 bg-teal-600 dark:bg-teal-400 rounded-full"></div>
                Get In Touch
              </h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-teal-600 dark:text-teal-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Email</p>
                    <a href="mailto:sulthon.alfarizky@email.com" className="text-sm text-gray-700 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                      sulthon.alfarizky@email.com
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Divider */}
          <div className="h-px mb-8 bg-linear-to-r from-transparent via-teal-300/50 dark:via-teal-700/50 to-transparent" />

          {/* Bottom Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center gap-6 md:flex-row md:justify-between"
          >
            <div className="text-center md:text-left">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                © {currentYear} M Sulthon Alfarizky. All rights reserved.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/about"
                className="text-sm text-gray-600 dark:text-gray-400 transition-colors hover:text-teal-600 dark:hover:text-teal-400"
              >
                Privacy
              </Link>
              <div className="w-px h-4 bg-gray-300 dark:bg-slate-700" />
              <Link
                href="/about"
                className="text-sm text-gray-600 dark:text-gray-400 transition-colors hover:text-teal-600 dark:hover:text-teal-400"
              >
                Terms
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
