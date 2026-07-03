"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Playback } from "@/lib/projects";

export default function VideoLightbox({
  source,
  title,
  onClose,
}: {
  source: Playback | null;
  title?: string;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!source) return;
    setLoading(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [source, onClose]);

  // Kick off autoplay for native video as soon as it mounts.
  useEffect(() => {
    if (source?.type === "native" && videoRef.current) {
      videoRef.current.play().catch(() => {
        // If the browser blocks sound autoplay, retry muted so it still plays.
        if (videoRef.current) {
          videoRef.current.muted = true;
          videoRef.current.play().catch(() => {});
        }
      });
    }
  }, [source]);

  return (
    <AnimatePresence>
      {source && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md md:p-10"
        >
          <motion.div
            initial={{ scale: 0.94, y: 18 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 18 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1100px]"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs tracking-[.14em] text-paper/70">
                {title ? `NOW PLAYING // ${title.toUpperCase()}` : "NOW PLAYING"}
              </span>
              <button
                onClick={onClose}
                aria-label="Close video"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors hover:border-signal hover:bg-signal"
              >
                ✕
              </button>
            </div>

            <div className="relative aspect-video overflow-hidden rounded-[18px] border border-paper/[.14] bg-panel shadow-[0_30px_80px_rgba(0,0,0,.6)]">
              {loading && (
                <span className="absolute inset-0 z-10 flex items-center justify-center">
                  <span className="h-10 w-10 animate-spin rounded-full border-2 border-paper/20 border-t-signal" />
                </span>
              )}

              {source.type === "native" ? (
                <video
                  ref={videoRef}
                  src={source.url}
                  poster={source.poster}
                  controls
                  autoPlay
                  playsInline
                  preload="auto"
                  onCanPlay={() => setLoading(false)}
                  onWaiting={() => setLoading(true)}
                  onPlaying={() => setLoading(false)}
                  className="absolute inset-0 h-full w-full bg-ink"
                />
              ) : (
                <iframe
                  src={source.url}
                  title={title ?? "Signal Visuals video"}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  onLoad={() => setLoading(false)}
                  className="absolute inset-0 h-full w-full border-0"
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
