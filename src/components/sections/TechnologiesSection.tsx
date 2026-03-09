import { CheckCircle, Zap as ZapIcon } from "lucide-react";

/**
 * TechnologiesSection - Server Component
 * 
 * Displays tech stack categories with lists.
 * Pure static content = perfect for SEO.
 * 
 * Performance Impact:
 * - Bundle: 0KB (server-rendered)
 * - SEO: ✅ Technologies indexed for portfolio keywords
 */

const techCategories = [
  { 
    name: "Core Skills", 
    techs: ["Jaringan Komputer", "Embedded System", "Analisis Sistem", "Pemograman Komputer", "Internet Of Things", "Database Management", "UI/UX Design"] 
  },
  { 
    name: "Development Tools", 
    techs: ["Visual Studio Code", "Arduino IDE", "Blue J", "Proteus", "Git", "Kanban", "AI"] 
  },
  { 
    name: "Database & Virtualization", 
    techs: ["MySQL", "Virtual Box"] 
  },
  { 
    name: "Networking & Design", 
    techs: ["Cisco Packet Tracer", "Wireshark", "Figma"] 
  },
];

export function TechnologiesSection() {
  return (
    <section className="relative px-4 py-20 bg-linear-to-b from-transparent via-slate-50/3 to-transparent dark:via-slate-950/3">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-teal-700 rounded-full bg-teal-50/80 dark:bg-teal-500/10 dark:text-teal-300 backdrop-blur-sm border border-teal-200/50 dark:border-teal-500/20 mb-4">
            <ZapIcon className="w-4 h-4" />
            Keahlian & Tools
          </span>
          <h2 className="mb-4 text-4xl font-bold text-transparent md:text-5xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
            Keahlian & Tools
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Kompetensi teknis dan perangkat yang saya kuasai
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {techCategories.map((category, idx) => (
            <div
              key={idx}
              className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
            >
              <h4 className="font-bold text-slate-900 dark:text-white mb-4 text-lg">
                {category.name}
              </h4>
              <div className="space-y-2">
                {category.techs.map((tech, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400"
                  >
                    <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    <span className="text-sm">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
