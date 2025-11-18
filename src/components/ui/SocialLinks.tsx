"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter, ExternalLink } from "lucide-react";
import { useState } from "react";

interface SocialLink {
  id: string;
  icon: React.ReactNode;
  label: string;
  href: string;
  color: string;
}

interface SocialLinksProps {
  direction?: "horizontal" | "vertical";
  size?: "sm" | "md" | "lg";
  showLabels?: boolean;
  animated?: boolean;
}

const socialLinks: SocialLink[] = [
  {
    id: "github",
    icon: <Github className="w-5 h-5" />,
    label: "GitHub",
    href: "https://github.com",
    color: "hover:text-gray-800 dark:hover:text-gray-200",
  },
  {
    id: "linkedin",
    icon: <Linkedin className="w-5 h-5" />,
    label: "LinkedIn",
    href: "https://linkedin.com",
    color: "hover:text-blue-600 dark:hover:text-blue-400",
  },
  {
    id: "twitter",
    icon: <Twitter className="w-5 h-5" />,
    label: "Twitter",
    href: "https://twitter.com",
    color: "hover:text-sky-500 dark:hover:text-sky-400",
  },
  {
    id: "email",
    icon: <Mail className="w-5 h-5" />,
    label: "Email",
    href: "mailto:hello@example.com",
    color: "hover:text-red-500 dark:hover:text-red-400",
  },
];

export function SocialLinks({
  direction = "horizontal",
  size = "md",
  showLabels = false,
  animated = true,
}: SocialLinksProps) {
  const [clickedId, setClickedId] = useState<string | null>(null);

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  const iconSizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const handleClick = (id: string, href: string) => {
    setClickedId(id);
    window.open(href, "_blank");
    setTimeout(() => setClickedId(null), 600);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  const clickVariants = {
    initial: { scale: 1 },
    click: {
      scale: [1, 1.3, 0.8, 1.1, 1],
      rotate: [0, 10, -10, 5, 0],
      transition: {
        duration: 0.6,
        type: "spring" as const,
        stiffness: 200,
        damping: 10,
      },
    },
  };

  const isVertical = direction === "vertical";

  return (
    <motion.div
      variants={animated ? containerVariants : undefined}
      initial={animated ? "hidden" : undefined}
      animate={animated ? "visible" : undefined}
      className={`flex gap-3 ${isVertical ? "flex-col" : "flex-row"} items-center justify-center`}
    >
      {socialLinks.map((link) => (
        <motion.div
          key={link.id}
          variants={animated ? itemVariants : undefined}
          animate={clickedId === link.id ? "click" : "initial"}
          onClick={() => handleClick(link.id, link.href)}
        >
          <motion.button
            variants={clickVariants}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            className={`relative ${sizeClasses[size]} rounded-full border-2 border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 transition-all duration-300 flex items-center justify-center group overflow-hidden ${
              link.color
            }`}
          >
            <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-linear-to-r from-teal-500/0 via-teal-500/20 to-teal-500/0 group-hover:opacity-100" />
            <div className="relative flex items-center justify-center">{link.icon}</div>
          </motion.button>

          {showLabels && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              whileHover={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute ml-2 text-xs font-medium pointer-events-none text-slate-600 dark:text-slate-400 left-full whitespace-nowrap"
            >
              {link.label}
            </motion.span>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
}
