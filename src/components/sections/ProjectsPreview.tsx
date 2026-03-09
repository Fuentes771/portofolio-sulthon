import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

/**
 * ProjectsPreview - Server Component
 * 
 * Displays featured projects with static data.
 * Future: Can be wrapped in Suspense for async data fetching.
 * 
 * Performance Impact:
 * - Bundle: 0KB (server-rendered)
 * - SEO: ✅ Projects indexable by search engines
 * - Future-ready: Suspense boundary prepared for database queries
 */

const projects = [
  {
    title: "Tsunami Monitoring Dashboard",
    description: "Sistem monitoring tsunami real-time menggunakan sensor piezoelectric dan ESP32",
    tech: ["Python", "ESP32", "React", "Firebase"],
    image: "bg-linear-to-br from-cyan-600 to-blue-600",
    imagePath: "/images/projects/tsunami-dashboard.jpg",
    link: "/projects",
  },
  {
    title: "Pekon Teluk Kiluan Digital Hub",
    description: "Platform digital desa untuk showcase UMKM kerajinan kerang dan pariwisata",
    tech: ["Next.js", "React", "Tailwind CSS", "Firebase"],
    image: "bg-linear-to-br from-teal-600 to-green-600",
    imagePath: "/images/projects/village-hub.jpg",
    link: "/projects",
  },
  {
    title: "SINTAKS - Sistem Penataan Kontak",
    description: "Aplikasi web manajemen kontak modern dengan PHP native dan fitur keamanan lengkap",
    tech: ["PHP", "MySQL", "Session Management"],
    image: "bg-linear-to-br from-slate-700 to-gray-600",
    imagePath: "/images/projects/sintaks.jpg",
    link: "/projects",
  },
];

/**
 * ProjectCard - Server Component
 * Static project card without animations (graceful degradation)
 */
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <div className="rounded-2xl overflow-hidden bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
      {/* Project Image/Gradient */}
      <div className="h-48 relative overflow-hidden">
        {/* Background Image */}
        <Image
          src={project.imagePath}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />
        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-2xl font-bold text-white drop-shadow-lg relative z-10">{project.title}</h3>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6">
        <p className="mb-4 text-gray-600 dark:text-gray-400">{project.description}</p>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech, i) => (
            <span 
              key={i} 
              className="px-3 py-1 text-xs font-medium text-teal-700 bg-teal-50/80 dark:bg-teal-500/10 dark:text-teal-300 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* View Details Link */}
        <Link href={project.link}>
          <button className="text-teal-700 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 font-medium flex items-center gap-2 transition-colors hover:gap-3 duration-200">
            Lihat Lebih Lanjut <ExternalLink className="w-4 h-4" />
          </button>
        </Link>
      </div>
    </div>
  );
}

/**
 * ProjectsSkeleton - Loading State
 * Displays while projects are being fetched (future async data)
 */
export function ProjectsSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="rounded-2xl overflow-hidden bg-white dark:bg-slate-800 shadow-lg animate-pulse">
          <div className="h-48 bg-slate-200 dark:bg-slate-700" />
          <div className="p-6 space-y-4">
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
            <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded" />
            <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
            <div className="flex gap-2">
              <div className="h-6 w-16 bg-slate-200 dark:bg-slate-700 rounded-full" />
              <div className="h-6 w-16 bg-slate-200 dark:bg-slate-700 rounded-full" />
              <div className="h-6 w-16 bg-slate-200 dark:bg-slate-700 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * ProjectsPreview - Main Component
 * Server Component with Suspense-ready structure
 */
export function ProjectsPreview() {
  return (
    <section className="relative px-4 py-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-transparent md:text-5xl bg-linear-to-r from-slate-700 via-slate-800 to-slate-700 dark:from-slate-200 dark:via-slate-100 dark:to-slate-200 bg-clip-text">
            Project Terbaru
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Koleksi project yang telah saya kerjakan dengan dedikasi penuh
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className="text-center mt-12">
          <Link href="/projects">
            <button className="px-8 py-3 font-semibold text-white bg-linear-to-r from-teal-600 to-teal-700 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200">
              Lihat Semua Project
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * Future Enhancement:
 * 
 * When connecting to database, wrap ProjectGrid in Suspense:
 * 
 * export async function ProjectsPreview() {
 *   return (
 *     <section>
 *       <Suspense fallback={<ProjectsSkeleton />}>
 *         <ProjectsGrid />
 *       </Suspense>
 *     </section>
 *   );
 * }
 * 
 * async function ProjectsGrid() {
 *   const projects = await db.projects.findMany({ take: 3 });
 *   return <div>...</div>;
 * }
 */
