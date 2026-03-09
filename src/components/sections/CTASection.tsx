import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { ChevronRight } from "lucide-react";

/**
 * CTASection - Server Component
 * 
 * Call-to-action section encouraging users to make contact.
 * Static HTML with styled Link button.
 * 
 * Performance Impact:
 * - Bundle: 0KB (server-rendered)
 * - CTA always visible = better conversion rate
 */

export function CTASection() {
  return (
    <section className="relative px-4 py-20 bg-linear-to-r from-teal-600 via-teal-700 to-teal-600 dark:from-teal-900 dark:via-teal-900 dark:to-teal-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
          Mari Bermitra Bersama
        </h2>
        <p className="mb-8 text-lg text-teal-100">
          Siap mengubah ide Anda menjadi kenyataan dengan solusi web yang inovatif dan profesional
        </p>
        <Link href="/contact">
          <Button variant="primary" size="lg" className="inline-flex items-center gap-2">
            Hubungi Saya Sekarang
            <ChevronRight className="w-5 h-5" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
