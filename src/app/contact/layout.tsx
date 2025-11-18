import { Metadata } from "next";
import { pageMetadata, generateMetadata } from "@/src/lib/metadata";

export const metadata: Metadata = generateMetadata(
  pageMetadata.contact.title,
  pageMetadata.contact.description
);

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
