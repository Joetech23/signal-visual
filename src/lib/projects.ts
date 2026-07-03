// ─────────────────────────────────────────────────────────────
// PORTFOLIO DATA — Signal Visuals
//
// Videos are hosted on Google Drive. The grid shows lightweight
// Drive thumbnail IMAGES (fast, lazy-loaded); the full player only
// loads inside the lightbox when a card is opened. To add a video,
// paste its Drive file ID into the right category array below.
// ─────────────────────────────────────────────────────────────

import { driveEmbed, driveThumb, toEmbed } from "./site";

export type Category =
  | "Talk Shows"
  | "Music Videos"
  | "Motion Graphics"
  | "Documentaries"
  | "Content";

export const categories: Category[] = [
  "Talk Shows",
  "Music Videos",
  "Motion Graphics",
  "Documentaries",
  "Content",
];

export const categoryMeta: Record<
  Category,
  { singular: string; glyph: string; tagline: string }
> = {
  "Talk Shows": {
    singular: "Talk Show",
    glyph: "◍",
    tagline: "Multi-camera studio conversation",
  },
  "Music Videos": {
    singular: "Music Video",
    glyph: "♪",
    tagline: "Performance & narrative music film",
  },
  "Motion Graphics": {
    singular: "Motion Graphic",
    glyph: "◈",
    tagline: "Design brought to life in motion",
  },
  Documentaries: {
    singular: "Documentary",
    glyph: "▣",
    tagline: "Real stories, told with depth",
  },
  Content: {
    singular: "Content",
    glyph: "❏",
    tagline: "Platform-native short-form",
  },
};

export interface Project {
  id: string;
  title: string;
  category: Category;
  tagline: string;
  glyph: string;
  driveId: string;
  videoUrl: string;
  thumb: string;
  /**
   * Optional external link (YouTube / Vimeo / direct .mp4). When set, it takes
   * priority over the Drive file for playback — useful if a hero piece is later
   * uploaded to a streaming host.
   */
  externalUrl?: string;
}

/** How a project should be played inside the lightbox. */
export type Playback =
  | { type: "native"; url: string; poster: string }
  | { type: "iframe"; url: string };

// Raw Google Drive file IDs per category.
const driveIds: Record<Category, string[]> = {
  "Talk Shows": [
    "1hOMYPdqGxELIFWntYtUf8zbTE26wIYcg",
    "1PqUKdn-Dz6YV3bVT1YlmwMO39WxLDysK",
    "12P85PjRkGCKaAQ05qDVHCBV951PaGUSL",
  ],
  "Music Videos": [
    "1sXPVCRsQ1uZ3GNkI1t_Q-qvvPrbSs9zQ",
    "1bSxhq7gkXn6oPUyO1lKYXeurlK5v9idO",
    "1w0nxZmD0g-35g-LKKFBJEOL1mAclQWQP",
    "1Xg33uSwcTIdRfGdOGF2NERKC2UHA2puS",
  ],
  "Motion Graphics": [
    "1-Th5rl8g1s0dwGeSqSEQ5Cl09OjRqGhQ",
    "1Spp3fXjawKuzHnLGp-QDqE9u3jpZtX6W",
    "1dJF5ERzdi2Jvu_MwWgJRMybMGJT8zGTu",
    "1ldAGO_Y6xDVIhGxlv6LLVZqcO3nHJaI9",
    "1QnDLuvB9l5RkhJCq8m5IFZUjtAutdpEa",
    "1yiwGsavkUDzWV6sOL4R7_KlhpeRZrcGD",
    "1lVoJeGxxiFdvfN9FxjfClEA52JMjJjX3",
    "1AtQMECyNShg3My-eMOprAKQ5yly1h37N",
    "19waCJh9Tzfck1S0aJnhtbCG33XZasqxX",
    "1QgI-_e7wNFx0ElAQ6aEkRXkSaFIxio-r",
    "1RQns3HurVdB-37-TH6pMWDeEUln1YApt",
  ],
  Documentaries: [
    "1hJsS3nD8zFmFO5-Fzdk4jFgeY1e6xA5z",
    "1EV9T0G2mw_jKn2p_wcWSIlWphFzE5YSl",
    "1ZELxcJJHHgfyV8KfA41ksjDkPC9gpmTU",
    "1YTdhLPwx-YIA9QJIMdnJBqdhYKY_6y1x",
    "14uuJ7c3Y5euMiCZ1PH4PHtGdwE4t9tou",
    "1SxtCNVjVM67ht7G4wLdBSzHtdq7O-WMz",
    "1QPbRjZ-Un9rAlQaL4GC1Hyrm4CUpUPat",
    "12FErDY2iD4u7Ble9pf3T0gY6nYc8yy5m",
    "1uhJvdiaTgnRCgy5uLJYfL0sCgQsuZ9WQ",
    "1VK1Kl6PwJzR-wR470whQVDmBeHtBpHXB",
    "1dxZV3L5JGwxSijgeAZ7fDCWBa22r3wMJ",
    "19MD_3PadvEBI1E2cyHyBJyP715BpSohI",
    "1OOz_7MUA0yD8_CIOxIHJ-3-oHBKta8nK",
    "17aBqC8y4usELjBN-y6Th0qwhTVAtzHcY",
    "12E6gzeDnLJodzhkyJcXE2Bf0bZ_7kxNX",
    "18FbI8dYx3ciyAt4iMvibtgXvpi7F7hdU",
    "1Iswcm9Oi0c3VXByqcE34iiy0Uz2L8A3Y",
    "1Ku6FRFhMzKjvir-edwKsZAGhNfvPaYYr",
    "1Af98cEGdjyEbnGymRacFG1jKS7xheNe0",
    "1jXCoidrbC3RpBkEHU35HrUO6A4GhKkwl",
  ],
  Content: [
    // Batch 1
    "1cpNLz3C0aIt0_MY-prjOeqhoFJNqz4fH",
    "1rzYVa1RM5GjyuzgBAia14yXc2syAxHOt",
    "115u_nm2TzrIfuW1cpYwSQrtS7tiAt-Up",
    "1jNJVdFCJsvLH01Sv39Bjxcd6YbudIkW8",
    "1jVcElNOuO_AJsL4OUcE_hslIMWzTKOmu",
    "1mnMw07mvScE-ydSr_IqHbAj5G7U0LLfC",
    "1QlPZ-o5KhsYi3qekKhmBfjHXV7_X_EpG",
    "1VqbVeXpDAr7x4pYeYY_DtOunFY3AK4uS",
    "1waE7MAhrOY73uNtaFu9laekwheLAHqA3",
    "1axqWe70fYTEr-PSMb3Y0fvgOu98srZrb",
    "1BEZn-rJgQmtCLbbMjExEAIEMEy2sc709",
    "154GtvVZVCzBOTijCm5z8jIQTVMyHP9Pb",
    "1B4pG8LryhA_2jwq_HemrbgLv2Y1kgIgO",
    "1sZTZJql4y09p2O7QN-HliEdQYW7nHU0D",
    "1vfyPLjr6kka0q09W0XP2RcjmEO3_xDFO",
    "1lwVgVpk_FNRLw9XEwjjx4H02huaITKsD",
    "1Wa15FCRll6jTBemF0nfgHnSGKFoHR61A",
    "1pAvlt033h8FN8glm-kqu2irwM270iqiK",
    "1Sw1jRmDcS3cXIUctBp1zUvYJLFsYafzb",
    "1L9tWaS_13-F0RKEMSa91pALYuieK9-y3",
    "1KEOvfxEYEP07amjgKQVmnZdgAgXEoljK",
    "19BC7hKCLdauBjBXFSGfJx3lfHuOKxC2i",
    "111pN68iufVnj127w8NpYDViT5nPMkLNG",
    // Batch 2
    "1Khyb_IEIeqf0w2J8ZZjZeocMUhJ3TRGW",
    "1X_qG8KpNcCOemJ3Qwj7Q4UEKIb9VUZpY",
    "1bhSj30YcnzL2jkl1GgBuRGa5fpvgmCiW",
    "1k6k_EEJlRU7tkLAQnCA4Y7CRt3oTYrtz",
    "1_7KkrY7fuxjiiVRlVUF-gFk8Qz2Ua0Go",
    "1PudWSNAdBk_OEG_XPIvkuAwPJ90awNz7",
    "1ddaV7wSYEH_U20xgwnDfvPLtGmN6uYbw",
    "1ox5N05v-Z1B8eoyh9LQ3PEsNvbh3Catj",
    "1PwkjfjPh6hFTLs8oRSBx606SJ1Sg9mci",
    "1jAeDpCWOOHSCZmdXf9b98T2vWmVDiLlk",
    "1PiwPIcloHi2oEwIoZ6wdwkxPL9IY6LHr",
    "13fiQwaepuA6AaXmIY5iQrXtHIlNLJAnU",
    "1ARQ5S8WfP0EbsrxxNHXTio4JzeTks9Nx",
    "1OGvSrt1wyEaAF1vGuQHAgZ4AlPGQZVP_",
    "1ghLCt79FhL-LaGiiwUR_-6Mv42t1o4UH",
    "1xpa6DNu9YTx78U-iIlEKGsgY4RtkzPuq",
    "1C4ONBCzqtDY3hZkqzwa3u38r8fLWtfHw",
    "1updJKkdWHG_wcWGDfuVS6dOAhnQYXqUR",
    "1uGKVjDZQOyJ-X-XeNOpA69OueNt8FpaQ",
    "1tEaKT-iPmYNrftLyMUu83WQEBaNZ2ptL",
    "1nO7HX98u59Fo51LH8KUbQB7tVDEpQpBK",
    "1EKRGaOMm_fH9jZA88o0TEadwoTN2KRm5",
    "1ROn-AsRE5iKye3RrKQ9uS7ss4VvToxyr",
    "15X0AG9HpDQgCLd-4Qqwgfl6mvzvG3Ut3",
    "1hoH_dAJhpmk8p-6sDmgfigJJYbkRtjgv",
    "1bOTWleJZUFtHLTkeQdPYXOgCugYNIdOy",
    "11_WvykgcKrH9sZMuh9YigM31JACTJ0qX",
    "1Qt7nfPrXnrMX1tJGor1qcXBRboAQ-cgL",
    "1icAOVaSdx9NBFdPEO8iZu5ijK7hYApWK",
    "1ZiD_Hj5ihdJE4r21WH8-D55iShkXxuAJ",
    "1U1LkWp3OoA6nlaoowX1jWV_0NuJYTWKM",
    "1prOkTIsLI5X9Lb7UrYz8QL1XoE98EHzz",
  ],
};

// Build the flat, typed project list from the ID map.
export const projects: Project[] = categories.flatMap((category) => {
  const meta = categoryMeta[category];
  return driveIds[category].map((driveId, i) => ({
    id: driveId,
    title: `${meta.singular} ${String(i + 1).padStart(2, "0")}`,
    category,
    tagline: meta.tagline,
    glyph: meta.glyph,
    driveId,
    videoUrl: driveEmbed(driveId),
    thumb: driveThumb(driveId),
  }));
});

// ── Featured on the home page ──
// How many pieces to spotlight per category, in display order.
// Documentaries lead, then Content, then the rest.
const featuredPlan: [Category, number][] = [
  ["Documentaries", 3],
  ["Content", 2],
  ["Music Videos", 1],
  ["Motion Graphics", 1],
  ["Talk Shows", 1],
];

export const featuredProjects: Project[] = featuredPlan.flatMap(([category, n]) =>
  projects.filter((p) => p.category === category).slice(0, n)
);

/**
 * Decide how a project plays. Drive files stream through our proxy into a native
 * <video> (so they autoplay); an externalUrl (YouTube/Vimeo) plays in an iframe.
 */
export function playback(project: Project): Playback {
  if (project.externalUrl) {
    return { type: "iframe", url: toEmbed(project.externalUrl) ?? project.externalUrl };
  }
  return {
    type: "native",
    url: `/api/video/${project.driveId}`,
    poster: project.thumb,
  };
}
