import type { Metadata } from "next";
import Link from "next/link";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import SectionTag from "@/components/SectionTag";
import { reasons } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — Signal Visuals",
  description:
    "Signal Visuals is a creative media production company in Abuja, Nigeria — visual storytelling through video production, editing and live broadcast.",
};

const values = [
  {
    num: "01",
    title: "Craft first",
    desc: "Every cut, grade and frame is deliberate. We sweat the details others skip, because audiences feel the difference even when they can't name it.",
  },
  {
    num: "02",
    title: "Story over spectacle",
    desc: "Technology serves the narrative — not the other way round. If it doesn't move the story, it doesn't make the edit.",
  },
  {
    num: "03",
    title: "Reliability is creative",
    desc: "Deadlines met, streams that never drop, deliverables that arrive ready. Trust is the foundation every bold idea stands on.",
  },
  {
    num: "04",
    title: "Built for platforms",
    desc: "A film lives differently on a cinema screen, a feed and a story. We design content native to wherever your audience already is.",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Header */}
      <header className="relative overflow-hidden bg-[radial-gradient(1100px_520px_at_22%_18%,rgba(216,35,5,.16),transparent_62%)] px-6 pb-20 pt-[160px] md:px-10">
        <div className="sv-grid-texture pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[1200px] animate-fade-up">
          <SectionTag>02 / ABOUT US</SectionTag>
          <h1 className="stretch-120 mb-6 mt-4 text-[clamp(44px,7.4vw,104px)] font-black uppercase leading-[.94] tracking-[-.01em]">
            The studio behind
            <br />
            <span className="text-signal">the signal.</span>
          </h1>
        </div>
      </header>

      <Marquee />

      {/* Story */}
      <section className="border-t border-paper/10 px-6 py-[110px] md:px-10">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-10 md:grid-cols-[minmax(240px,1fr)_minmax(300px,1.6fr)] md:gap-[60px]">
          <Reveal>
            <SectionTag>THE STORY</SectionTag>
            <h2 className="stretch-118 mb-0 mt-3.5 text-[clamp(30px,4vw,48px)] font-black uppercase leading-[1.02]">
              Ideas in,
              <br />
              impact out.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="flex flex-col gap-6 text-[17px] leading-[1.75] text-paper/[.72] [text-wrap:pretty]">
              <p className="m-0">
                Signal Visuals is a creative media production company dedicated to
                delivering high-quality visual storytelling through video production,
                editing, and live broadcast solutions. We specialize in transforming ideas
                into compelling visual experiences that engage, inform, and inspire
                audiences across digital platforms.
              </p>
              <p className="m-0">
                With a strong eye for detail and a passion for storytelling, we combine
                creativity with technical expertise to produce content that stands out in
                today&rsquo;s fast-paced media landscape. From concept to final delivery,
                every project is engineered to travel — across screens, platforms and
                audiences.
              </p>
              <p className="m-0">
                Based in Abuja, Nigeria, we work with brands, creators, organizations and
                events that want their story told with clarity and confidence.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="border-t border-paper/10 bg-panel px-6 py-[110px] md:px-10">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-paper/[.12] bg-ink p-9 transition-colors hover:border-signal">
              <div className="mb-4 font-mono text-xs tracking-[.14em] text-signal">VISION</div>
              <p className="stretch-112 m-0 text-[clamp(20px,2.2vw,26px)] font-extrabold uppercase leading-[1.3]">
                A leading creative media studio known for innovation, excellence, and
                impactful storytelling across Africa and beyond.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-paper/[.12] bg-ink p-9 transition-colors hover:border-signal">
              <div className="mb-4 font-mono text-xs tracking-[.14em] text-signal">MISSION</div>
              <p className="stretch-112 m-0 text-[clamp(20px,2.2vw,26px)] font-extrabold uppercase leading-[1.3]">
                Helping brands, creators and organizations communicate clearly and
                creatively through high-quality visual content.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-paper/10 px-6 py-[110px] md:px-10">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <div className="mb-12 flex flex-wrap items-baseline justify-between gap-5">
              <h2 className="stretch-118 m-0 text-[clamp(32px,4.6vw,56px)] font-black uppercase">
                What we stand for
              </h2>
              <SectionTag>VALUES</SectionTag>
            </div>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
            {values.map((v, i) => (
              <Reveal key={v.num} delay={i * 0.08}>
                <div className="relative h-full border-t-2 border-paper/[.15] px-1.5 pt-[26px] transition-colors duration-300 hover:border-signal">
                  <div className="stretch-120 mb-3.5 text-[44px] font-black leading-none text-paper/[.14]">
                    {v.num}
                  </div>
                  <h3 className="mb-2 mt-0 text-[17px] font-extrabold uppercase tracking-[.05em]">
                    {v.title}
                  </h3>
                  <p className="m-0 text-sm leading-[1.65] text-paper/60 [text-wrap:pretty]">
                    {v.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why us + CTA */}
      <section className="border-t border-paper/10 bg-[radial-gradient(900px_400px_at_20%_0%,rgba(216,35,5,.1),transparent_60%),#0A0A0A] px-6 py-[110px] md:px-10">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-10 md:grid-cols-[minmax(240px,1fr)_minmax(300px,1.6fr)] md:gap-[60px]">
          <Reveal>
            <SectionTag>04 / WHY US</SectionTag>
            <h2 className="stretch-118 mb-8 mt-3.5 text-[clamp(30px,4vw,48px)] font-black uppercase leading-[1.02]">
              Why teams
              <br />
              choose us.
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-signal px-[30px] py-4 text-sm font-bold tracking-[.08em] text-paper no-underline transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(216,35,5,.35)]"
            >
              START A PROJECT
            </Link>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="flex flex-col">
              {reasons.map((r) => (
                <div
                  key={r.num}
                  className="flex items-center gap-6 border-b border-paper/[.12] px-2 py-[26px] transition-all duration-300 hover:bg-signal/5 hover:pl-[22px]"
                >
                  <span className="min-w-8 font-mono text-xs text-signal">{r.num}</span>
                  <span className="text-[19px] font-bold tracking-[.01em]">{r.text}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
