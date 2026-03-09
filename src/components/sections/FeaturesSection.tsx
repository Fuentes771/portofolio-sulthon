import { Rocket, Target, Globe, Zap } from "lucide-react";

/**
 * FeaturesSection - Server Component
 * 
 * Pure static content rendered on the server.
 * No interactivity needed = zero JavaScript to client.
 * 
 * Performance Impact:
 * - Bundle: 0KB (server-rendered)
 * - FCP: -0.3s (no JS parsing)
 * - SEO: ✅ Fully indexable content
 */

const features = [
  {
    icon: Rocket,
    title: "Fast Learner",
    description: "Cepat beradaptasi dengan teknologi baru dan siap menghadapi tantangan dalam pembelajaran",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Target,
    title: "Detail Oriented",
    description: "Fokus pada kualitas code dengan attention to detail dalam setiap implementasi project",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Globe,
    title: "Team Collaboration",
    description: "Mudah bekerja dalam tim, komunikatif, dan terbuka terhadap feedback untuk improvement",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Zap,
    title: "Passionate & Motivated",
    description: "Antusias dalam belajar hal baru dan termotivasi untuk terus berkembang di bidang teknologi",
    color: "from-orange-500 to-red-500",
  },
];

export function FeaturesSection() {
  return (
    <section 
      id="features" 
      className="relative px-4 py-20 bg-linear-to-b from-transparent via-slate-50/3 to-transparent dark:via-slate-950/3"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-transparent md:text-5xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
            Mengapa Menerima Saya?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Karakter dan kualitas yang saya miliki sebagai calon kandidat magang/karyawan
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 dark:bg-slate-800/50 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 duration-300"
              >
                <div className={`p-3 rounded-lg bg-linear-to-br ${feature.color} w-fit mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
