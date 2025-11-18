"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import React from "react";

interface TabItem {
  label: string;
  value: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
}

interface TabsProps {
  items: TabItem[];
  defaultValue?: string;
}

export function Tabs({ items, defaultValue }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultValue || items[0].value);

  return (
    <div>
      {/* Tab Buttons */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-200 dark:border-slate-700">
        {items.map((item) => (
          <motion.button
            key={item.value}
            onClick={() => setActiveTab(item.value)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`
              px-4 py-3 font-medium transition-all relative
              ${activeTab === item.value
                ? "text-teal-600 dark:text-teal-400"
                : "text-gray-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
              }
            `}
          >
            <div className="flex items-center gap-2">
              {item.icon}
              {item.label}
            </div>

            {activeTab === item.value && (
              <motion.div
                layoutId="tab-indicator"
                className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-teal-600 to-teal-700"
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="relative">
        {items.map((item) => (
          activeTab === item.value && (
            <motion.div
              key={item.value}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {item.content}
            </motion.div>
          )
        ))}
      </div>
    </div>
  );
}
