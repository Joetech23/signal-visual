import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionTag from "@/components/SectionTag";
import { services, steps } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — Signal Visuals",
  description:
    "Video production, editing & post-production, livestream broadcast and social media content — full-service creative media production in Abuja, Nigeria.",
};

export default function ServicesPage() {
  return (
    <main>
      {/* Header */}
      <header className="relative overflow-hidden bg-[radial-gradient(1100px_520px_at_78%_18%,rgba(216,35,5,.16),transparent_62%)] px-6 pb-20 pt-[160px] md:px-10">
        <div className="sv-grid-texture pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[1200px] animate-fade-up">
          <SectionTag>03 / SERVICES</SectionTag>
          <h1 className="stretch-120 mb-6 mt-4 text-[clamp(44px,7.4vw,104px)] font-black uppercase leading-[.94] tracking-[-.01em]">
            Full-stack
            <br />
            <span className="sv-stroke-text">visual</span>{" "}
            <span className="text-signal">production.</span>
          </h1>
          <p className="m-0 max-w-[560px] text-[17px] leading-[1.65] text-paper/[.68] [text-wrap:pretty]">
            From the first storyboard to the final export — one team across production,
            post and live broadcast.
          </p>
        </div>
      </header>

      {/* Service detail blocks */}
      <section className="border-t border-paper/10 px-6 py-[60px] md:px-10">
        <div className="mx-auto flex max-w-[1200px] flex-col">
          {services.map((svc) => (
            <Reveal key={svc.slug}>
              <div
                id={svc.slug}
                className="grid scroll-mt-28 grid-cols-1 items-start gap-8 border-b border-paper/10 py-[60px] md:grid-cols-[minmax(240px,1fr)_minmax(300px,1.6fr)] md:gap-[60px]"
              >
                <div>
                  <div className="mb-4 flex items-center gap-4">
                    <span className="font-mono text-[13px] text-signal">{svc.num}</span>
                    <span className="text-2xl text-paper/40">{svc.glyph}</span>
                  </div>
                  <h2 className="stretch-118 m-0 text-[clamp(26px,3.2vw,40px)] font-black uppercase leading-[1.05]">
                    {svc.title}
                  </h2>
                  <p className="mb-0 mt-5 text-base leading-[1.7] text-paper/[.65] [text-wrap:pretty]">
                    {svc.desc}
                  </p>
                </div>
                <div className="flex flex-col">
                  {svc.details.map((d, j) => (
                    <div
                      key={d}
                      className="flex items-center gap-5 border-b border-paper/[.12] px-2 py-5 transition-all duration-300 last:border-b-0 hover:bg-signal/5 hover:pl-5"
                    >
                      <span className="min-w-9 font-mono text-xs text-signal">
                        /{String(j + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[16.5px] font-bold tracking-[.01em]">{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-paper/10 bg-[radial-gradient(900px_400px_at_20%_0%,rgba(216,35,5,.1),transparent_60%),#0A0A0A] px-6 py-[110px] md:px-10">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-5">
              <h2 className="stretch-118 m-0 text-[clamp(32px,4.6vw,56px)] font-black uppercase">
                How we work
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

          <Reveal delay={0.2}>
            <div className="mt-20 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-paper/[.12] bg-ink p-8 md:p-10">
              <div>
                <h3 className="stretch-118 m-0 text-[clamp(22px,2.6vw,32px)] font-black uppercase">
                  Have a project in mind?
                </h3>
                <p className="mb-0 mt-2 text-[15px] text-paper/60">
                  Tell us the vision — we&rsquo;ll engineer the signal.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-signal px-[30px] py-4 text-sm font-bold tracking-[.08em] text-paper no-underline transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(216,35,5,.35)]"
              >
                GET IN TOUCH
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
