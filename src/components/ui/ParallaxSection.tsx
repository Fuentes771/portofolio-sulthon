"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxSectionProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right";
  speed?: number; // 0-1, where 1 is fastest
  className?: string;
}

export function ParallaxSection({
  children,
  direction = "up",
  speed = 0.3,
  className = "",
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Calculate transform values based on direction
  const getTransformValues = () => {
    const distance = 100 * speed; // pixels to move
    
    switch (direction) {
      case "up":
        return useTransform(scrollYProgress, [0, 1], [distance, -distance]);
      case "down":
        return useTransform(scrollYProgress, [0, 1], [-distance, distance]);
      case "left":
        return useTransform(scrollYProgress, [0, 1], [distance, -distance]);
      case "right":
        return useTransform(scrollYProgress, [0, 1], [-distance, distance]);
      default:
        return useTransform(scrollYProgress, [0, 1], [distance, -distance]);
    }
  };

  const y = direction === "up" || direction === "down" ? getTransformValues() : 0;
  const x = direction === "left" || direction === "right" ? getTransformValues() : 0;

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y, x }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}

// Parallax background component for sections
export function ParallaxBackground({
  children,
  bgClassName = "bg-slate-100 dark:bg-slate-800",
  speed = 0.1,
}: {
  children: React.ReactNode;
  bgClassName?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", `${30 * speed}%`]);

  return (
    <div ref={ref} className="relative overflow-hidden">
      <motion.div
        className={`absolute inset-0 -z-10 ${bgClassName}`}
        style={{ y: backgroundY }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}