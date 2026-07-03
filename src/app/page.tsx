import Link from "next/link";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import SectionTag from "@/components/SectionTag";
import FeaturedWork from "@/components/FeaturedWork";
import { reasons, services, steps } from "@/lib/site";

export default function Home() {
  return (
    <main>
      {/* ============ HERO ============ */}
      <header
        id="top"
        className="relative flex min-h-[92vh] flex-col justify-center overflow-hidden bg-[radial-gradient(1100px_520px_at_78%_18%,rgba(216,35,5,.16),transparent_62%)] px-6 pb-[60px] pt-[140px] md:px-10"
      >
        <div className="sv-grid-texture pointer-events-none absolute inset-0" />
        <div className="relative mx-auto w-full max-w-[1200px] animate-fade-up">
          <div className="mb-9 inline-flex items-center gap-2.5 rounded-full border border-paper/[.18] px-4 py-2 font-mono text-xs tracking-[.12em] text-paper/75">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-signal" />
            LIVE FROM ABUJA, NIGERIA
          </div>
          <h1 className="stretch-120 m-0 text-[clamp(48px,8.4vw,118px)] font-black uppercase leading-[.94] tracking-[-.01em]">
            Capturing <span className="text-signal">Vision.</span>
            <br />
            Amplifying <span className="sv-stroke-text">Stories.</span>
          </h1>
          <p className="mb-11 mt-[34px] max-w-[560px] text-lg leading-[1.65] text-paper/[.68] [text-wrap:pretty]">
            Creative media production — video, editing and live broadcast — turning ideas
            into visual experiences that engage, inform and inspire.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/work"
              className="inline-flex items-center gap-3 rounded-full bg-signal px-[30px] py-4 text-sm font-bold tracking-[.08em] text-paper no-underline transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(216,35,5,.35)]"
            >
              ▶&nbsp; WATCH SHOWREEL
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-3 rounded-full border border-paper/[.28] px-[30px] py-4 text-sm font-bold tracking-[.08em] text-paper no-underline transition-colors hover:border-signal hover:bg-signal/10"
            >
              OUR SERVICES
            </Link>
          </div>
        </div>
      </header>

      {/* ============ MARQUEE ============ */}
      <Marquee />

      {/* ============ FEATURED WORK ============ */}
      <FeaturedWork />

      {/* ============ ABOUT ============ */}
      <section id="about" className="border-t border-paper/10 px-6 py-[110px] md:px-10">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-10 md:grid-cols-[minmax(240px,1fr)_minmax(300px,1.6fr)] md:gap-[60px]">
          <Reveal>
            <SectionTag>02 / ABOUT US</SectionTag>
            <h2 className="stretch-118 mb-0 mt-3.5 text-[clamp(30px,4vw,48px)] font-black uppercase leading-[1.02]">
              Stories,
              <br />
              engineered
              <br />
              to travel.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="flex flex-col gap-6 text-[17px] leading-[1.75] text-paper/[.72] [text-wrap:pretty]">
              <p className="m-0">
                Signal Visuals is a creative media production company dedicated to
                delivering high-quality visual storytelling through video production,
                editing, and live broadcast solutions. We specialize in transforming
                ideas into compelling visual experiences that engage, inform, and inspire
                audiences across digital platforms.
              </p>
              <p className="m-0">
                With a strong eye for detail and a passion for storytelling, we combine
                creativity with technical expertise to produce content that stands out in
                today&rsquo;s fast-paced media landscape.
              </p>
              <div className="mt-2 grid grid-cols-1 gap-px overflow-hidden rounded-[14px] border border-paper/[.12] bg-paper/[.12] sm:grid-cols-2">
                <div className="bg-panel p-[26px]">
                  <div className="mb-2.5 font-mono text-[11px] tracking-[.14em] text-signal">
                    VISION
                  </div>
                  <p className="m-0 text-[14.5px] leading-[1.65] text-paper/[.78]">
                    A leading creative media studio known for innovation, excellence, and
                    impactful storytelling across Africa and beyond.
                  </p>
                </div>
                <div className="bg-panel p-[26px]">
                  <div className="mb-2.5 font-mono text-[11px] tracking-[.14em] text-signal">
                    MISSION
                  </div>
                  <p className="m-0 text-[14.5px] leading-[1.65] text-paper/[.78]">
                    Helping brands, creators and organizations communicate clearly and
                    creatively through high-quality visual content.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section id="services" className="border-t border-paper/10 bg-panel px-6 py-[110px] md:px-10">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <div className="mb-12 flex flex-wrap items-baseline justify-between gap-5">
              <h2 className="stretch-118 m-0 text-[clamp(32px,4.6vw,56px)] font-black uppercase">
                What we do
              </h2>
              <SectionTag>03 / SERVICES</SectionTag>
            </div>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5">
            {services.map((svc, i) => (
              <Reveal key={svc.num} delay={i * 0.08}>
                <Link
                  href={`/services#${svc.slug}`}
                  className="flex h-full cursor-pointer flex-col gap-[60px] rounded-2xl border border-paper/[.12] bg-ink p-[26px] pt-[30px] text-paper no-underline transition-all duration-300 hover:-translate-y-1.5 hover:border-signal hover:bg-[#0D0605]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[13px] text-signal">{svc.num}</span>
                    <span className="text-xl text-paper/40">{svc.glyph}</span>
                  </div>
                  <div>
                    <h3 className="stretch-112 mb-2.5 mt-0 text-[19px] font-extrabold uppercase leading-[1.25] tracking-[.02em]">
                      {svc.title}
                    </h3>
                    <p className="m-0 text-sm leading-[1.6] text-paper/60 [text-wrap:pretty]">
                      {svc.desc}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY US ============ */}
      <section className="border-t border-paper/10 px-6 py-[110px] md:px-10">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-10 md:grid-cols-[minmax(240px,1fr)_minmax(300px,1.6fr)] md:gap-[60px]">
          <Reveal>
            <SectionTag>04 / WHY US</SectionTag>
            <h2 className="stretch-118 mb-0 mt-3.5 text-[clamp(30px,4vw,48px)] font-black uppercase leading-[1.02]">
              Why teams
              <br />
              choose us.
            </h2>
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

      {/* ============ APPROACH ============ */}
      <section
        id="approach"
        className="border-t border-paper/10 bg-[radial-gradient(900px_400px_at_20%_0%,rgba(216,35,5,.1),transparent_60%),#0A0A0A] px-6 py-[110px] md:px-10"
      >
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-5">
              <h2 className="stretch-118 m-0 text-[clamp(32px,4.6vw,56px)] font-black uppercase">
                Our approach
              </h2>
              <SectionTag>05 / PROCESS</SectionTag>
            </div>
            <p className="mb-[52px] mt-0 max-w-[640px] text-[16.5px] leading-[1.7] text-paper/[.65] [text-wrap:pretty]">
              Every project begins with understanding your vision. From there we craft a
              tailored creative process, ensuring every piece of content aligns with your
              goals and connects with your audience.
            </p>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
            {steps.map((st, i) => (
              <Reveal key={st.num} delay={i * 0.08}>
                <div className="relative border-t-2 border-paper/[.15] px-1.5 pt-[26px] transition-colors duration-300 hover:border-signal">
                  <div className="stretch-120 mb-3.5 text-[44px] font-black leading-none text-paper/[.14]">
                    {st.num}
                  </div>
                  <h3 className="mb-2 mt-0 text-[17px] font-extrabold uppercase tracking-[.05em]">
                    {st.title}
                  </h3>
                  <p className="m-0 text-sm leading-[1.6] text-paper/60">{st.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
