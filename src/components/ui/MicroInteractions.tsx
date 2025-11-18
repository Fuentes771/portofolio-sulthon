"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Animated button with hover and click effects
export function AnimatedButton({
  children,
  onClick,
  className = "",
  variant = "primary",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
}) {
  const [isHovered, setIsHovered] = useState(false);
  
  const getVariantClasses = () => {
    switch (variant) {
      case "primary":
        return "bg-teal-500 hover:bg-teal-600 text-white";
      case "secondary":
        return "bg-slate-200 hover:bg-slate-300 text-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-200";
      case "outline":
        return "bg-transparent border border-teal-500 text-teal-500 hover:bg-teal-50 dark:hover:bg-slate-800";
      case "ghost":
        return "bg-transparent hover:bg-slate-100 text-slate-700 dark:text-slate-300 dark:hover:bg-slate-800";
      default:
        return "bg-teal-500 hover:bg-teal-600 text-white";
    }
  };

  return (
    <motion.button
      className={`relative px-6 py-2 font-medium rounded-lg transition-colors ${getVariantClasses()} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
    >
      <AnimatePresence>
        {isHovered && (
          <motion.span
            className="absolute inset-0 rounded-lg opacity-25 bg-linear-to-r from-white to-transparent"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.15, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>
      {children}
    </motion.button>
  );
}

// Animated icon with hover effect
export function AnimatedIcon({
  icon: Icon,
  size = 24,
  className = "",
  onClick,
}: {
  icon: React.ElementType;
  size?: number;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center cursor-pointer ${className}`}
      whileHover={{ scale: 1.2, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
    >
      <Icon size={size} />
    </motion.div>
  );
}

// Animated card with hover effect
export function AnimatedCard({
  children,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <motion.div
      className={`p-6 bg-white rounded-lg shadow-md dark:bg-slate-800 ${className}`}
      whileHover={{ 
        y: -5, 
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" 
      }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

// Animated badge with pulse effect
export function AnimatedBadge({
  children,
  className = "",
  pulse = false,
}: {
  children: React.ReactNode;
  className?: string;
  pulse?: boolean;
}) {
  return (
    <motion.span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}
      whileHover={{ scale: 1.1 }}
      animate={pulse ? { scale: [1, 1.1, 1] } : {}}
      transition={pulse ? { repeat: Infinity, duration: 2 } : {}}
    >
      {children}
    </motion.span>
  );
}

// Animated text with hover effect
export function AnimatedText({
  children,
  className = "",
  staggerChildren = 0.03,
}: {
  children: string;
  className?: string;
  staggerChildren?: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  
  const characters = children.split("");
  
  return (
    <motion.span
      className={`inline-block ${className}`}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {characters.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className="inline-block"
          animate={
            isHovered
              ? {
                  y: [0, -5, 0],
                  color: ["currentColor", "var(--accent-primary)", "currentColor"],
                  transition: {
                    delay: index * staggerChildren,
                    duration: 0.3,
                  },
                }
              : {}
          }
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

// Tooltip component
export function Tooltip({
  children,
  content,
  position = "top",
}: {
  children: React.ReactNode;
  content: string;
  position?: "top" | "bottom" | "left" | "right";
}) {
  const [isVisible, setIsVisible] = useState(false);
  
  const getPositionStyles = () => {
    switch (position) {
      case "top":
        return "bottom-full left-1/2 -translate-x-1/2 mb-2";
      case "bottom":
        return "top-full left-1/2 -translate-x-1/2 mt-2";
      case "left":
        return "right-full top-1/2 -translate-y-1/2 mr-2";
      case "right":
        return "left-full top-1/2 -translate-y-1/2 ml-2";
      default:
        return "bottom-full left-1/2 -translate-x-1/2 mb-2";
    }
  };
  
  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className={`absolute z-50 px-2 py-1 text-xs font-medium text-white bg-slate-800 rounded whitespace-nowrap ${getPositionStyles()}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            {content}
            <div
              className={`absolute w-2 h-2 bg-slate-800 transform rotate-45 ${
                position === "top"
                  ? "top-full -translate-y-1/2 left-1/2 -translate-x-1/2"
                  : position === "bottom"
                  ? "bottom-full translate-y-1/2 left-1/2 -translate-x-1/2"
                  : position === "left"
                  ? "left-full -translate-x-1/2 top-1/2 -translate-y-1/2"
                  : "right-full translate-x-1/2 top-1/2 -translate-y-1/2"
              }`}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}