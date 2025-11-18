"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ThemeToggle } from "../ui/ThemeToggle";
import { useReducedMotion } from "@/src/lib/use-reduced-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [visible, setVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 10);
      setVisible(currentScrollY < lastScrollY || currentScrollY < 10);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <motion.nav
      initial={shouldReduceMotion ? {} : { y: -100 }}
      animate={shouldReduceMotion ? {} : { y: visible ? 0 : -100 }}
      transition={shouldReduceMotion ? {} : { duration: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4 transition-all duration-300 ease-in-out ${
        scrolled
          ? "bg-white dark:bg-slate-900 backdrop-blur-md shadow-lg border-b border-slate-200 dark:border-slate-700"
          : "bg-transparent"
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <motion.div
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="text-2xl font-bold text-transparent bg-linear-to-r from-teal-600 to-slate-700 dark:from-teal-400 dark:to-slate-300 bg-clip-text"
        >
          <Link href="/">Porto.</Link>
        </motion.div>

        <div className="items-center hidden gap-1 md:flex" role="menubar">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} role="menuitem">
              <motion.div
                whileHover={shouldReduceMotion ? {} : { y: -2 }}
                className="relative px-4 py-2 transition-colors rounded-lg text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 group"
              >
                {link.label}
                <motion.div
                  initial={shouldReduceMotion ? {} : { scaleX: 0 }}
                  whileHover={shouldReduceMotion ? {} : { scaleX: 1 }}
                  transition={shouldReduceMotion ? {} : { duration: 0.2 }}
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-teal-500 to-slate-600 origin-left"
                />
              </motion.div>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <motion.button
            whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 transition-colors rounded-lg md:hidden hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </div>

      <motion.div
        initial={shouldReduceMotion ? {} : { opacity: 0, height: 0 }}
        animate={shouldReduceMotion ? 
          { height: mobileOpen ? "auto" : 0 } : 
          { opacity: mobileOpen ? 1 : 0, height: mobileOpen ? "auto" : 0 }
        }
        transition={shouldReduceMotion ? {} : { duration: 0.3 }}
        className="mt-4 overflow-hidden md:hidden"
        id="mobile-menu"
        role="menu"
      >
        <div className="flex flex-col gap-2 pt-4 pb-4 border-t border-slate-200 dark:border-slate-800">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              role="menuitem"
            >
              <motion.div
                whileHover={shouldReduceMotion ? {} : { x: 5 }}
                className="px-4 py-2 transition-colors rounded-lg text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {link.label}
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.div>
    </motion.nav>
  );
}