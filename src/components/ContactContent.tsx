"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionTag from "./SectionTag";
import { contact, services } from "@/lib/site";

const inputClass =
  "w-full rounded-xl border border-paper/[.16] bg-panel px-5 py-4 text-[15px] text-paper outline-none transition-colors placeholder:text-paper/35 focus:border-signal";

export default function ContactContent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  // No backend yet — compose the enquiry into the studio inbox.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Project enquiry${service ? ` — ${service}` : ""} (${name || "via website"})`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service || "Not sure yet"}\n\n${message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <main>
      {/* Header */}
      <header className="relative overflow-hidden bg-[radial-gradient(1100px_520px_at_50%_10%,rgba(216,35,5,.16),transparent_62%)] px-6 pb-16 pt-[160px] md:px-10">
        <div className="sv-grid-texture pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[1200px] animate-fade-up">
          <SectionTag>06 / CONTACT</SectionTag>
          <h1 className="stretch-120 mb-6 mt-4 text-[clamp(44px,7.4vw,104px)] font-black uppercase leading-[.94] tracking-[-.01em]">
            Start the <span className="text-signal">conversation.</span>
          </h1>
          <p className="m-0 max-w-[560px] text-[17px] leading-[1.65] text-paper/[.68] [text-wrap:pretty]">
            Tell us about the project — goals, timeline, platform. We respond within one
            business day.
          </p>
        </div>
      </header>

      <section className="border-t border-paper/10 px-6 py-20 md:px-10">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-[70px]">
          {/* Form */}
          <Reveal>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block font-mono text-[11px] tracking-[.14em] text-paper/50">
                    YOUR NAME
                  </label>
                  <input
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ada Obi"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block font-mono text-[11px] tracking-[.14em] text-paper/50">
                    EMAIL
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <span className="mb-2 block font-mono text-[11px] tracking-[.14em] text-paper/50">
                  WHAT DO YOU NEED?
                </span>
                <div className="flex flex-wrap gap-2">
                  {[...services.map((s) => s.title), "Something else"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setService(service === s ? "" : s)}
                      className={`rounded-full border px-4 py-2 font-mono text-[11px] tracking-[.08em] transition-colors ${
                        service === s
                          ? "border-signal bg-signal text-paper"
                          : "border-paper/[.18] text-paper/60 hover:border-paper/40 hover:text-paper"
                      }`}
                    >
                      {s.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block font-mono text-[11px] tracking-[.14em] text-paper/50">
                  THE PROJECT
                </label>
                <textarea
                  id="message"
                  required
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Goals, audience, timeline, references — anything that helps us understand the vision."
                  className={`${inputClass} resize-y`}
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex w-fit items-center gap-3 rounded-full bg-signal px-[34px] py-4 text-sm font-bold tracking-[.08em] text-paper transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(216,35,5,.35)]"
              >
                SEND ENQUIRY →
              </button>
              <p className="m-0 font-mono text-[11px] tracking-[.06em] text-paper/40">
                {"// Opens your mail app with everything pre-filled."}
              </p>
            </form>
          </Reveal>

          {/* Direct channels */}
          <Reveal delay={0.12}>
            <div className="flex flex-col gap-4">
              <h2 className="stretch-118 m-0 mb-2 text-2xl font-black uppercase">
                Direct channels
              </h2>
              <a
                href={`mailto:${contact.email}`}
                className="rounded-[14px] border border-paper/[.14] p-6 text-paper no-underline transition-colors hover:border-signal hover:bg-signal/[.06]"
              >
                <div className="mb-3 font-mono text-[11px] tracking-[.14em] text-paper/50">EMAIL</div>
                <div className="break-all text-[15.5px] font-bold">{contact.email}</div>
              </a>
              <a
                href={contact.phoneHref}
                className="rounded-[14px] border border-paper/[.14] p-6 text-paper no-underline transition-colors hover:border-signal hover:bg-signal/[.06]"
              >
                <div className="mb-3 font-mono text-[11px] tracking-[.14em] text-paper/50">
                  PHONE / WHATSAPP
                </div>
                <div className="text-[15.5px] font-bold">{contact.phone}</div>
              </a>
              <div className="rounded-[14px] border border-paper/[.14] p-6">
                <div className="mb-3 font-mono text-[11px] tracking-[.14em] text-paper/50">SOCIALS</div>
                <div className="text-[15.5px] font-bold">{contact.social}</div>
              </div>
              <div className="rounded-[14px] border border-paper/[.14] p-6">
                <div className="mb-3 font-mono text-[11px] tracking-[.14em] text-paper/50">STUDIO</div>
                <div className="text-[15.5px] font-bold">{contact.location}</div>
                <p className="mb-0 mt-2 text-[13px] leading-relaxed text-paper/50">
                  On-location shoots and live broadcasts available nationwide.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
