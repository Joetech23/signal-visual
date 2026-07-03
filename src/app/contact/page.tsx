import type { Metadata } from "next";
import ContactContent from "@/components/ContactContent";

export const metadata: Metadata = {
  title: "Contact — Signal Visuals",
  description:
    "Start a project with Signal Visuals — video production, post-production and livestream broadcast in Abuja, Nigeria.",
};

export default function ContactPage() {
  return <ContactContent />;
}
