import { TestimonialCard } from "@/src/components/ui/TestimonialCard";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { Star } from "lucide-react";

/**
 * TestimonialsSection - Server Component
 * 
 * Displays client testimonials.
 * Static content optimized for social proof and SEO.
 * 
 * Performance Impact:
 * - Bundle: 0KB (server-rendered)
 * - SEO: ✅ Reviews indexed for credibility
 */

export function TestimonialsSection() {
  return (
    <section className="relative px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Testimoni"
          title="Kata Klien Tentang Saya"
          subtitle="Kepuasan klien adalah prioritas utama saya"
          icon={<Star className="w-4 h-4" />}
        />

        <div className="grid gap-8 md:grid-cols-3 mt-16">
          <TestimonialCard
            name="Budi Santoso"
            role="CEO"
            company="Tech Startup"
            content="Sulthon sangat profesional dan responsif dalam mengerjakan project. Hasilnya melebihi ekspektasi dengan timeline yang tepat."
            rating={5}
          />

          <TestimonialCard
            name="Siti Nurhaliza"
            role="Product Manager"
            company="E-Commerce Brand"
            content="Website yang dibangun sangat user-friendly dan performa luar biasa. Customer engagement meningkat signifikan setelah redesign."
            rating={5}
          />

          <TestimonialCard
            name="Reza Wijaya"
            role="Founder"
            company="Digital Agency"
            content="Kolaborasi yang sangat smooth. Sulthon tidak hanya developer, tapi juga memberikan masukan berharga untuk UX/UI."
            rating={4.5}
          />
        </div>
      </div>
    </section>
  );
}
