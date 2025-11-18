"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter, Heart, ArrowUp } from "lucide-react";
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
    { icon: Github, label: "GitHub", href: "#", color: "hover:text-gray-700 dark:hover:text-gray-300" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/m-sulthon-alfarizky-630622174/", color: "hover:text-blue-600 dark:hover:text-blue-400" },
    { icon: Twitter, label: "Twitter", href: "#", color: "hover:text-blue-400 dark:hover:text-blue-300" },
    { icon: Mail, label: "Email", href: "mailto:sulthon.alfarizky@email.com", color: "hover:text-red-600 dark:hover:text-red-400" },
  ];

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const services = [
    "Web Development",
    "UI/UX Design",
    "Mobile Development",
    "Consulting",
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-white border-t dark:bg-slate-900 border-slate-200 dark:border-slate-800">
      <div className="relative px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-12 mb-12 md:grid-cols-2 lg:grid-cols-4"
          >
            {/* Brand Section */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <h3 className="mb-3 text-2xl font-bold text-transparent bg-linear-to-r from-teal-600 to-teal-700 dark:from-teal-400 dark:to-teal-400 bg-clip-text">
                Sulthon
              </h3>
              <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                Creative developer crafting beautiful and interactive web experiences with modern technologies.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 transition-all ${social.color}`}
                    title={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <h4 className="mb-4 font-bold text-slate-900 dark:text-white">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 transition-colors dark:text-gray-400 hover:text-teal-700 dark:hover:text-teal-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <h4 className="mb-4 font-bold text-slate-900 dark:text-white">Services</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <a href="#" className="text-sm text-gray-600 transition-colors dark:text-gray-400 hover:text-teal-700 dark:hover:text-teal-400">
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Newsletter */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <h4 className="mb-4 font-bold text-slate-900 dark:text-white">Stay Updated</h4>
              <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                Subscribe to get updates on new projects and insights.
              </p>
              <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="px-4 py-2 text-sm placeholder-gray-500 bg-gray-100 border border-gray-200 rounded-lg dark:bg-slate-800 text-slate-900 dark:text-white dark:placeholder-gray-400 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-4 py-2 text-sm font-medium text-white transition-all rounded-lg bg-linear-to-r from-teal-600 to-teal-700 hover:shadow-lg"
                >
                  Subscribe
                </motion.button>
              </form>
            </motion.div>
          </motion.div>

          {/* Divider */}
          <div className="h-px mb-8 bg-linear-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent" />

          {/* Bottom Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-between gap-6 md:flex-row"
          >
            <div className="text-center md:text-left">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                © {currentYear} Sulthon. All rights reserved. Made with{" "}
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="inline-block text-red-600 dark:text-red-400"
                >
                  <Heart className="w-4 h-4 fill-current" />
                </motion.span>
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/about"
                className="text-sm text-gray-600 transition-colors dark:text-gray-400 hover:text-teal-700 dark:hover:text-teal-400"
              >
                Privacy
              </Link>
              <div className="w-px h-4 bg-gray-300 dark:bg-slate-700" />
              <Link
                href="/about"
                className="text-sm text-gray-600 transition-colors dark:text-gray-400 hover:text-teal-700 dark:hover:text-teal-400"
              >
                Terms
              </Link>
            </div>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 text-white transition-all bg-teal-600 rounded-full hover:shadow-lg"
              title="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
