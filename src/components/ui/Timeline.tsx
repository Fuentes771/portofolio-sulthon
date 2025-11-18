"use client";

import { motion } from "framer-motion";
import React from "react";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
}

interface TimelineProps {
  events: TimelineEvent[];
}

export function Timeline({ events }: TimelineProps) {
  return (
    <div className="relative space-y-8">
      {/* Vertical Line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-linear-to-b from-teal-600 via-teal-500 to-transparent" />

      {events.map((event, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: index * 0.1 }}
          className="relative pl-24"
        >
          {/* Circle Indicator */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute left-0 flex items-center justify-center w-16 h-16 text-white rounded-full shadow-lg bg-linear-to-br from-teal-600 to-teal-700">
              {event.icon ? (
                React.cloneElement(event.icon as React.ReactElement<any>, { className: "w-8 h-8" })
              ) : (
                <span className="text-xl font-bold">{index + 1}</span>
              )}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            whileHover={{ y: -4 }}
            className="p-6 transition-shadow bg-white border dark:bg-slate-800 rounded-xl border-slate-200 dark:border-slate-700 hover:shadow-lg"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {event.title}
                </h3>
              </div>
              <span className="px-3 py-1 text-sm font-semibold text-teal-700 rounded-full dark:text-teal-400 bg-teal-50 dark:bg-teal-500/10">
                {event.year}
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">{event.description}</p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
