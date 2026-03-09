import { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://sulthon-portfolio.vercel.app";

export const siteConfig = {
  name: "M Sulthon Alfarizky - Teknik Informatika",
  description: "Portfolio mahasiswa Teknik Informatika yang fokus pada networking, embedded systems, IoT, dan pengembangan solusi teknologi inovatif.",
  url: baseUrl,
  ogImage: `${baseUrl}/og-image.png`,
  twitter: "@sulthon_dev",
  author: "M Sulthon Alfarizky",
  keywords: [
    "Teknik Informatika",
    "Networking",
    "Embedded Systems",
    "IoT",
    "Internet of Things",
    "Jaringan Komputer",
    "Arduino",
    "Portfolio",
  ],
};

export function generateMetadata(
  title: string,
  description: string,
  ogImage?: string,
  additionalMeta?: Record<string, string>
): Metadata {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  const finalOgImage = ogImage || siteConfig.ogImage;

  return {
    title: fullTitle,
    description,
    keywords: siteConfig.keywords,
    authors: [{ name: siteConfig.author }],
    creator: siteConfig.author,
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: siteConfig.url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: finalOgImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [finalOgImage],
      creator: siteConfig.twitter,
    },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
    alternates: {
      canonical: siteConfig.url,
    },
    ...additionalMeta,
  };
}

export const pageMetadata = {
  home: {
    title: "Home",
    description: "Mahasiswa Teknik Informatika yang fokus pada networking, embedded systems, IoT, dan pengembangan solusi teknologi inovatif.",
  },
  about: {
    title: "About",
    description: "Perjalanan saya sebagai mahasiswa Teknik Informatika, skills, dan passion dalam teknologi networking dan embedded systems.",
  },
  projects: {
    title: "Projects",
    description: "Kumpulan project akademis dan personal dalam bidang IoT, networking, dan sistem embedded.",
  },
  contact: {
    title: "Contact",
    description: "Hubungi saya untuk kolaborasi project, diskusi teknologi, atau pertanyaan lainnya.",
  },
};
