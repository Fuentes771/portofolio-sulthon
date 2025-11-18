import { Metadata } from "next";
import { pageMetadata, generateMetadata } from "@/src/lib/metadata";

export const metadata: Metadata = generateMetadata(
  pageMetadata.about.title,
  pageMetadata.about.description
);

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
