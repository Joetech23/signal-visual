"use client";

import { forwardRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
  onPlay: (p: Project) => void;
  /** Load the thumbnail eagerly (use for the first, above-the-fold cards). */
  priority?: boolean;
}

// forwardRef is required so AnimatePresence mode="popLayout" (used on /work)
// can measure the card during filter transitions.
const ProjectCard = forwardRef<HTMLButtonElement, ProjectCardProps>(function ProjectCard(
  { project, index, onPlay, priority = false },
  ref
) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <motion.button
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onPlay(project)}
      className="group block w-full cursor-pointer border-0 bg-transparent p-0 text-left text-paper"
    >
      {/* Thumbnail */}
      <div
        className="sv-grid-texture relative aspect-video overflow-hidden rounded-2xl border border-paper/[.12] bg-panel transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-signal"
        style={{
          backgroundImage: `radial-gradient(560px 300px at ${
            index % 2 ? 22 : 78
          }% 18%, rgba(216,35,5,.2), transparent 62%)`,
        }}
      >
        {/* Video thumbnail — optimized via next/image */}
        {!failed && (
          <Image
            src={project.thumb}
            alt={project.title}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`object-cover transition-all duration-700 group-hover:scale-[1.05] ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Shimmer while the thumbnail loads */}
        {!loaded && !failed && (
          <span className="absolute inset-0 animate-pulse bg-gradient-to-br from-white/[.04] to-transparent" />
        )}

        {/* Dark gradient for legibility */}
        <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />

        <span className="stretch-120 absolute left-5 top-4 text-[42px] font-black leading-none text-paper/[.16] mix-blend-overlay">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute right-5 top-4 text-lg text-paper/60">{project.glyph}</span>

        {/* Play control */}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-signal/90 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-signal group-hover:shadow-[0_0_0_12px_rgba(216,35,5,.18)]">
            <span className="pl-1 text-xl text-paper">▶</span>
          </span>
        </span>

        <span className="absolute bottom-4 left-5 font-mono text-[10.5px] tracking-[.14em] text-paper/70">
          ▶ PLAY
        </span>
        <span className="absolute bottom-4 right-5 rounded-full border border-paper/20 bg-ink/50 px-2.5 py-1 font-mono text-[9.5px] tracking-[.12em] text-paper/70 backdrop-blur-sm">
          {project.category.toUpperCase()}
        </span>
      </div>

      {/* Meta */}
      <div className="flex items-start justify-between gap-4 px-1 pt-4">
        <div>
          <h3 className="stretch-112 m-0 text-[17px] font-extrabold uppercase leading-tight tracking-[.02em] transition-colors group-hover:text-signal">
            {project.title}
          </h3>
          <p className="mb-0 mt-1.5 text-[13px] leading-[1.5] text-paper/50">
            {project.tagline}
          </p>
        </div>
      </div>
    </motion.button>
  );
});

export default ProjectCard;
