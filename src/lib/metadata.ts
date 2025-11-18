import { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://sulthon-portfolio.vercel.app";

export const siteConfig = {
  name: "Sulthon - Full Stack Developer",
  description: "Professional portfolio showcasing full-stack development projects, skills, and expertise in modern web technologies.",
  url: baseUrl,
  ogImage: `${baseUrl}/og-image.png`,
  twitter: "@sulthon_dev",
  author: "Sulthon",
  keywords: [
    "Full Stack Developer",
    "Web Development",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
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
    description: "Full-stack developer specializing in modern web technologies and creating exceptional user experiences.",
  },
  about: {
    title: "About",
    description: "Learn about my journey, skills, experience, and passion for creating high-quality web solutions.",
  },
  projects: {
    title: "Projects",
    description: "Explore my portfolio of full-stack projects including e-commerce platforms, dashboards, and more.",
  },
  contact: {
    title: "Contact",
    description: "Get in touch with me for project inquiries, collaborations, or any questions.",
  },
};
