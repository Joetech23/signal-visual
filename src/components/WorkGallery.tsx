"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import SectionTag from "./SectionTag";
import VideoLightbox from "./VideoLightbox";
import ProjectCard from "./ProjectCard";
import { categories, projects, type Category, type Project } from "@/lib/projects";
import { toEmbed } from "@/lib/site";

type Filter = "All" | Category;

export default function WorkGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<Project | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length };
    for (const cat of categories) c[cat] = projects.filter((p) => p.category === cat).length;
    return c;
  }, []);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="relative overflow-hidden bg-[radial-gradient(1100px_520px_at_78%_18%,rgba(216,35,5,.16),transparent_62%)] px-6 pb-14 pt-[160px] md:px-10">
        <div className="sv-grid-texture pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[1200px] animate-fade-up">
          <SectionTag>01 / PORTFOLIO</SectionTag>
          <h1 className="stretch-120 mb-6 mt-4 text-[clamp(44px,7.4vw,104px)] font-black uppercase leading-[.94] tracking-[-.01em]">
            Selected <span className="text-signal">Work.</span>
          </h1>
          <p className="m-0 max-w-[560px] text-[17px] leading-[1.65] text-paper/[.68] [text-wrap:pretty]">
            Talk shows, music videos, motion design, documentaries and social content —{" "}
            <span className="text-paper/90">{projects.length}</span> pieces, every frame in
            service of the story.
          </p>
        </div>
      </header>

      {/* Filter bar */}
      <div className="sticky top-[76px] z-30 border-y border-paper/10 bg-ink/[.86] px-6 backdrop-blur-xl md:px-10">
        <div className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {(["All", ...categories] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-full border px-4 py-2 font-mono text-[11.5px] tracking-[.1em] transition-colors ${
                filter === f
                  ? "border-signal bg-signal text-paper"
                  : "border-paper/[.18] bg-transparent text-paper/60 hover:border-paper/40 hover:text-paper"
              }`}
            >
              {f.toUpperCase()}{" "}
              <span className={filter === f ? "text-paper/80" : "text-signal"}>
                /{counts[f]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="mx-auto max-w-[1200px] px-6 py-14 md:px-10">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onPlay={setActive} />
            ))}
          </AnimatePresence>
        </div>

        <p className="mt-16 border-t border-paper/10 pt-8 text-center font-mono text-xs tracking-[.1em] text-paper/40">
          {"// MORE WORK EVERY WEEK — FOLLOW "}
          <span className="text-signal">@signalvisuals</span>
        </p>
      </section>

      <VideoLightbox
        embedUrl={active ? toEmbed(active.videoUrl) : null}
        title={active?.title}
        onClose={() => setActive(null)}
      />
    </main>
  );
}
