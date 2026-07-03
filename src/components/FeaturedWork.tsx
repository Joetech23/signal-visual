"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import SectionTag from "./SectionTag";
import ProjectCard from "./ProjectCard";
import VideoLightbox from "./VideoLightbox";
import { featuredProjects, projects, type Project } from "@/lib/projects";
import { toEmbed } from "@/lib/site";

export default function FeaturedWork() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="work" className="mx-auto max-w-[1200px] px-6 py-[110px] md:px-10">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <div>
          <SectionTag>01 / FEATURED WORK</SectionTag>
          <h2 className="stretch-118 mb-0 mt-3 text-[clamp(32px,4.6vw,56px)] font-black uppercase leading-[1] tracking-tight">
            Selected <span className="text-signal">stories.</span>
          </h2>
        </div>
        <Link
          href="/work"
          className="inline-flex items-center gap-2 rounded-full border border-paper/[.28] px-6 py-3 text-[13px] font-bold tracking-[.08em] text-paper no-underline transition-colors hover:border-signal hover:bg-signal/10"
        >
          VIEW ALL {projects.length} →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {featuredProjects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              onPlay={setActive}
              priority={i < 3}
            />
          ))}
        </AnimatePresence>
      </div>

      <VideoLightbox
        embedUrl={active ? toEmbed(active.videoUrl) : null}
        title={active?.title}
        onClose={() => setActive(null)}
      />
    </section>
  );
}
