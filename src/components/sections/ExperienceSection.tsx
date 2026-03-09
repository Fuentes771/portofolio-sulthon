import { SectionHeader } from "../ui/SectionHeader";
import { ExperienceCard, ExperienceCardProps } from "./ExperienceCard";
import { Briefcase } from "lucide-react";

/**
 * ExperienceSection - Server Component
 *
 * Showcases 5 key career milestones with storytelling depth + technical credibility.
 * Professional yet human-centered — showing impact, not just tasks.
 *
 * Performance Impact:
 * - Bundle: ExperienceCard animations on client, data server-rendered
 * - SEO: ✅ All experience details indexable by search engines
 * - Accessibility: ✅ Content visible without JavaScript
 */

const experiences: ExperienceCardProps[] = [
  {
    title: "30 Days of Co-Creation in Coastal Lampung",
    badge: "Community Impact",
    badgeVariant: "success",
    period: "Jan–Feb 2025",
    icon: "🌊",
    context:
      "Month-long immersion in Teluk Kiluan village through BCA's Genera-Z Berbakti program",
    keyMoments: [
      "Shared pre-dawn fishing routines with elders to understand ocean behavior patterns",
      "Co-designed solutions with villagers on bamboo-floor workshops during monsoon rains",
      "Witnessed children's traditional dance performance on final day — a testament to community spirit",
    ],
    insight:
      "True impact grows when you sit as equals, not as \"helpers.\" Technology means little without empathy at its core.",
    backgroundPattern: "bg-gradient-to-br from-blue-400 to-teal-500",
  },
  {
    title: "National Runner-Up | Genera-Z Berbakti BCA 2025",
    badge: "🥈 National Runner-Up (Top 4 of 250+ teams)",
    badgeVariant: "warning",
    period: "Feb 2025",
    icon: "🏆",
    context: "Led Unila team to 2nd place nationally among 98 universities",
    achievements: [
      "Selected from hundreds of proposals for transformative community potential",
      "Executed 30-day field immersion in Teluk Kiluan's coastal ecosystem",
      "Presented human-centered outcomes to BCA/Bakti BCA national judges",
    ],
    impact:
      "Validated that sustainable development thrives at intersection of local wisdom + technical execution",
    techStack: ["IoT systems", "Web development", "Community co-design methodology"],
    backgroundPattern: "bg-gradient-to-br from-yellow-400 to-orange-500",
  },
  {
    title: "Tsunami Early-Warning Ecosystem | Teluk Kiluan",
    badge: "🥈 National Runner-Up Project",
    badgeVariant: "info",
    period: "Jan–Feb 2025",
    icon: "🌐",
    context:
      "Remote coastal village lacking affordable tsunami detection infrastructure",
    achievements: [
      "✓ Underwater vibration sensor (piezoelectric + ESP32) for seismic anomaly detection",
      "✓ Real-time web dashboard with SMS-alert integration for low-connectivity areas",
      "✓ Village digital hub + UMKM e-showcase for shellcraft artisans",
    ],
    techStack: ["Python", "IoT (ESP32)", "React", "Firebase", "Next.js"],
    links: [
      {
        label: "Tsunami Monitoring Dashboard",
        url: "https://monitoring.pekontelukkiluan.com",
      },
      {
        label: "Pekon Teluk Kiluan Digital Hub",
        url: "https://pekontelukkiluan.com",
      },
    ],
    backgroundPattern: "bg-gradient-to-br from-cyan-400 to-blue-600",
  },
  {
    title: "MEDISCAN.AI | Skin Health Diagnostic Platform",
    badge: "🥉 Bronze Award — iDrive 25 International Exhibition",
    badgeVariant: "warning",
    period: "Mar 2025",
    icon: "🤖",
    context: "Limited dermatological screening access in rural Indonesia",
    achievements: [
      "→ CNN model (MobileNetV2) for preliminary skin lesion analysis via image upload",
      "→ Privacy-first architecture: client-side processing, zero image storage",
      "→ WHO-aligned risk classification with clear \"consult doctor\" guidance",
    ],
    impact:
      "Awarded among 200+ global university teams for ethical AI implementation",
    techStack: ["TensorFlow.js", "React", "Tailwind CSS", "Firebase"],
    backgroundPattern: "bg-gradient-to-br from-purple-400 to-pink-500",
  },
  {
    title: "Computer Networks Lab Assistant | Universitas Lampung",
    badge: "Academic Role",
    badgeVariant: "secondary",
    period: "Aug 2024 – Present",
    icon: "🎓",
    achievements: [
      "→ Guide 120+ students in hands-on networking labs (Cisco Packet Tracer, Wireshark)",
      "→ Develop troubleshooting scenarios for TCP/IP, VLAN, and routing protocols",
      "→ Bridge theory-practice gaps through packet analysis workshops",
    ],
    impact:
      "✓ Improved average lab scores by 18% via structured feedback system\n✓ Created reusable lab modules adopted by 3+ teaching assistants",
    techStack: ["Cisco Packet Tracer", "Wireshark", "Python (automation scripts)"],
    backgroundPattern: "bg-gradient-to-br from-gray-400 to-slate-600",
  },
];

export function ExperienceSection() {
  return (
    <section className="relative px-4 py-20 bg-linear-to-b from-transparent via-slate-50/30 to-transparent dark:via-slate-950/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <SectionHeader
          tag="My Journey"
          title="Experience & Milestones"
          subtitle="Five key moments that shaped my approach to technology and human-centered impact"
          icon={<Briefcase className="w-4 h-4" />}
        />

        {/* Experience Cards Grid */}
        <div className="mt-16 space-y-8">
          {experiences.map((experience, idx) => (
            <ExperienceCard key={idx} {...experience} />
          ))}
        </div>
      </div>
    </section>
  );
}
