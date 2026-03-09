import { ChevronRight, TrendingUp } from "lucide-react";

/**
 * ProcessSection - Server Component
 * 
 * Explains working methodology with 4 steps.
 * Static content optimized for SEO and accessibility.
 * 
 * Performance Impact:
 * - Bundle: 0KB (server-rendered)
 * - SEO: ✅ Process description indexed for trust building
 */

const processSteps = [
  { 
    step: "01", 
    title: "Konsultasi", 
    description: "Diskusi mendalam tentang kebutuhan, target, dan visi project Anda"
  },
  { 
    step: "02", 
    title: "Perencanaan", 
    description: "Membuat roadmap, wireframe, dan dokumentasi project yang detail"
  },
  { 
    step: "03", 
    title: "Pengembangan", 
    description: "Coding berkualitas tinggi dengan best practices dan clean code"
  },
  { 
    step: "04", 
    title: "Testing & Deploy", 
    description: "QA menyeluruh dan deployment ke production dengan monitoring"
  },
];

export function ProcessSection() {
  return (
    <section className="relative px-4 py-20 bg-linear-to-b from-transparent via-slate-50/3 to-transparent dark:via-slate-950/3">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-teal-700 rounded-full bg-teal-50/80 dark:bg-teal-500/10 dark:text-teal-300 backdrop-blur-sm border border-teal-200/50 dark:border-teal-500/20 mb-4">
            <TrendingUp className="w-4 h-4" />
            Metodologi
          </span>
          <h2 className="mb-4 text-4xl font-bold text-transparent md:text-5xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
            Proses Kerja Saya
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Langkah-langkah sistematis untuk hasil maksimal
          </p>
        </div>

        {/* Process Steps Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((process, idx) => (
            <div key={idx} className="relative">
              {/* Step Card */}
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 h-full hover:shadow-lg transition-shadow">
                {/* Step Number */}
                <div className="text-4xl font-bold text-teal-600 dark:text-teal-400 mb-2">
                  {process.step}
                </div>

                {/* Step Title */}
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {process.title}
                </h4>

                {/* Step Description */}
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {process.description}
                </p>
              </div>

              {/* Arrow Between Steps (Desktop Only) */}
              {idx < 3 && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                  <ChevronRight className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
