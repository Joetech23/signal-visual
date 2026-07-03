// Central site content. Edit here — every page reads from this file.

export const contact = {
  email: "austinesammy4@gmail.com",
  phone: "0903 264 0404",
  phoneHref: "tel:09032640404",
  social: "@signalvisuals",
  location: "Abuja, Nigeria",
};

// Paste the showreel link (YouTube / Vimeo) here when it's ready —
// the home page hero player picks it up automatically.
export const showreelUrl = "";

export const services = [
  {
    num: "01",
    glyph: "✂",
    slug: "video-editing",
    title: "Video Editing & Post-Production",
    desc: "Rhythm, color and sound — cuts that hold attention from first frame to last.",
    details: [
      "Narrative + promotional edits",
      "Color grading & correction",
      "Sound design & audio mixing",
      "Motion graphics & titles",
      "Multi-format delivery",
    ],
  },
  {
    num: "02",
    glyph: "◉",
    slug: "video-production",
    title: "Video Production",
    desc: "Concept to camera. Full-service shoots planned and executed with precision.",
    details: [
      "Concept development & scripting",
      "Location scouting & shot design",
      "Multi-camera shoots",
      "Interviews & documentaries",
      "Brand, event & corporate films",
    ],
  },
  {
    num: "03",
    glyph: "((·))",
    slug: "livestream",
    title: "Livestream Production",
    desc: "Multi-camera live broadcast that keeps remote audiences in the room.",
    details: [
      "Multi-camera live switching",
      "Conferences, services & events",
      "Streaming to any platform",
      "On-screen graphics & lower thirds",
      "Recording + post-event edits",
    ],
  },
  {
    num: "04",
    glyph: "▣",
    slug: "social-content",
    title: "Social Media Content",
    desc: "Platform-native content built to travel — short-form, vertical, shareable.",
    details: [
      "Short-form vertical video",
      "Reels, Shorts & TikTok formats",
      "Content batching & calendars",
      "Captions & platform optimization",
      "Trend-aware creative direction",
    ],
  },
];

export const reasons = [
  { num: "/01", text: "Creative and detail-oriented approach" },
  { num: "/02", text: "Strong storytelling and audience engagement focus" },
  { num: "/03", text: "Reliable and professional delivery" },
  { num: "/04", text: "Adaptable to styles, industries and platforms" },
];

export const steps = [
  {
    num: "01",
    title: "Understand",
    desc: "Every project begins with your vision, goals and audience.",
  },
  {
    num: "02",
    title: "Plan",
    desc: "A tailored creative process — concept, script and shot design.",
  },
  {
    num: "03",
    title: "Produce",
    desc: "Shooting and capture with technical precision on set or live.",
  },
  {
    num: "04",
    title: "Deliver",
    desc: "Edit, grade and final delivery, ready for every platform.",
  },
];

/** Convert a YouTube / Vimeo / Google Drive share link into an embeddable player URL. */
export function toEmbed(url: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  let m = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{6,})/
  );
  if (m) return `https://www.youtube.com/embed/${m[1]}?rel=0&autoplay=1`;
  m = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (m) return `https://player.vimeo.com/video/${m[1]}?autoplay=1`;
  m = trimmed.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (m) return `https://drive.google.com/file/d/${m[1]}/preview`;
  return trimmed; // assume it's already a direct embed URL
}

/**
 * Google Drive file ID → local static thumbnail in /public/thumbs.
 * These are pre-downloaded at build time (see scripts/fetch-thumbs.mjs) so they
 * load instantly from our own origin and get optimized by next/image — far
 * faster and more reliable than hotlinking Drive, which blocks cross-origin <img>.
 */
export function driveThumb(id: string): string {
  return `/thumbs/${id}.jpg`;
}

/** Google Drive file ID → inline player embed URL. */
export function driveEmbed(id: string): string {
  return `https://drive.google.com/file/d/${id}/preview`;
}
