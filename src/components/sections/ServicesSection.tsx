import { ServiceCard } from "@/src/components/ui/ServiceCard";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { Code2, Lightbulb, BarChart3, Sparkles } from "lucide-react";

/**
 * ServicesSection - Server Component
 * 
 * Displays professional services offered.
 * Static content with styled cards.
 * 
 * Performance Impact:
 * - Bundle: 0KB (server-rendered)
 * - SEO: ✅ Services indexed for business keywords
 */

export function ServicesSection() {
  return (
    <section className="relative px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Kontribusi Saya"
          title="Yang Bisa Saya Berikan"
          subtitle="Skill dan kemampuan yang saya miliki untuk berkontribusi di tim Anda"
          icon={<Sparkles className="w-4 h-4" />}
        />

        <div className="grid gap-8 md:grid-cols-3 mt-16">
          <ServiceCard
            icon={<Code2 className="w-8 h-8" />}
            title="Full-Stack Development"
            description="Mengembangkan aplikasi web modern dengan teknologi frontend dan backend terkini"
            features={["React & Next.js", "PHP & MySQL", "REST API", "Firebase Integration"]}
            color="from-blue-600 to-blue-700"
          />

          <ServiceCard
            icon={<Lightbulb className="w-8 h-8" />}
            title="IoT & Networking"
            description="Implementasi sistem IoT dan konfigurasi jaringan untuk solusi smart technology"
            features={["ESP32 & Sensors", "Network Configuration", "Cisco Packet Tracer", "Wireshark Analysis"]}
            color="from-purple-600 to-purple-700"
            highlighted
          />

          <ServiceCard
            icon={<BarChart3 className="w-8 h-8" />}
            title="Problem Solving"
            description="Analisis masalah teknis dan memberikan solusi efektif dengan pendekatan terstruktur"
            features={["Critical Thinking", "Code Optimization", "Debugging & Testing", "Documentation"]}
            color="from-emerald-600 to-emerald-700"
          />
        </div>
      </div>
    </section>
  );
}
