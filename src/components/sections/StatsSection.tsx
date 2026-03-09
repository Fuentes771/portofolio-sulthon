import { Code2, Award, Users, Zap } from "lucide-react";

/**
 * StatsSection - Server Component
 * 
 * Static achievement statistics.
 * Note: Counter animations removed for server rendering.
 * Future: Can add client-side counter via dynamic import if needed.
 * 
 * Performance Impact:
 * - Bundle: 0KB (server-rendered)
 * - Accessibility: ✅ Static numbers always visible
 * - SEO: ✅ Statistics indexed for portfolio credibility
 */

const stats = [
  { label: "Semester", value: 6, icon: Award },
  { label: "Project Completed", value: 10, icon: Code2 },
  { label: "Learning Hours", value: 500, icon: Zap },
  { label: "Tech Skills", value: 12, icon: Users },
];

export function StatsSection() {
  return (
    <section className="relative px-4 py-20 bg-linear-to-b from-transparent via-slate-50/3 to-transparent dark:via-slate-950/3">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-transparent md:text-5xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
            Pencapaian
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-8 md:grid-cols-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="text-center">
                {/* Icon Circle */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-teal-600 to-teal-700 mb-4 mx-auto">
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Stat Value */}
                <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
                  {stat.value}+
                </h3>

                {/* Stat Label */}
                <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
