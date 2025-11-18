"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import Image from "next/image";

interface ProfileImageProps {
  src: string;
  alt: string;
  name?: string;
  title?: string;
}

export function ProfileImage({ src, alt, name, title }: ProfileImageProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.15;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.15;

    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <div ref={containerRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="flex items-center justify-center w-full h-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        {/* Background Glow */}
        <motion.div
          animate={{
            x: mousePosition.x,
            y: mousePosition.y,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="absolute inset-0 -z-10 bg-linear-to-r from-teal-500 via-blue-500 to-purple-500 rounded-3xl blur-2xl opacity-20"
        />

        {/* Main Image Container */}
        <motion.div
          animate={{
            x: mousePosition.x * 0.5,
            y: mousePosition.y * 0.5,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          whileHover={{ scale: 1.05 }}
          className="relative overflow-hidden border-2 shadow-2xl rounded-3xl border-teal-500/20 dark:border-teal-400/30"
        >
          <Image
            src={src}
            alt={alt}
            width={300}
            height={400}
            priority
            className="object-cover w-full h-auto"
          />

          {/* Overlay Gradient */}
          <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-linear-to-t from-black/30 to-transparent hover:opacity-100" />
        </motion.div>

        {/* Info Card */}
        {(name || title) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute px-6 py-4 transform -translate-x-1/2 bg-white border shadow-lg -bottom-20 left-1/2 dark:bg-slate-800 rounded-2xl border-slate-200 dark:border-slate-700 min-w-max"
          >
            {name && <p className="font-bold text-center text-slate-900 dark:text-white">{name}</p>}
            {title && <p className="text-sm text-center text-teal-600 dark:text-teal-400">{title}</p>}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
