import { Metadata } from "next";
import { pageMetadata, generateMetadata } from "@/src/lib/metadata";

export const metadata: Metadata = generateMetadata(
  pageMetadata.projects.title,
  pageMetadata.projects.description
);

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
