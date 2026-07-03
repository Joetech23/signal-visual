import type { Metadata } from "next";
import WorkGallery from "@/components/WorkGallery";

export const metadata: Metadata = {
  title: "Work — Signal Visuals",
  description:
    "Selected work by Signal Visuals — video production, post-production, livestream broadcast and social content from Abuja, Nigeria.",
};

export default function WorkPage() {
  return <WorkGallery />;
}
