import Link from "next/link";
import Logo from "./Logo";
import SectionTag from "./SectionTag";
import { contact } from "@/lib/site";

const cardClass =
  "rounded-[14px] border border-paper/[.14] p-6 text-paper no-underline transition-colors hover:border-signal hover:bg-signal/[.06]";
const labelClass =
  "mb-3 font-mono text-[11px] tracking-[.14em] text-paper/50";

export default function Footer() {
  return (
    <footer id="contact" className="border-t-2 border-signal bg-ink px-6 pb-12 pt-[110px] md:px-10">
      <div className="mx-auto max-w-[1200px]">
        <SectionTag>06 / CONTACT</SectionTag>
        <h2 className="stretch-120 mb-11 mt-4 text-[clamp(40px,7vw,92px)] font-black uppercase leading-[.96]">
          Let&rsquo;s make
          <br />
          <span className="text-signal">your signal</span> louder.
        </h2>

        <div className="mb-[70px] grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
          <a href={`mailto:${contact.email}`} className={cardClass}>
            <div className={labelClass}>EMAIL</div>
            <div className="break-all text-[15.5px] font-bold">{contact.email}</div>
          </a>
          <a href={contact.phoneHref} className={cardClass}>
            <div className={labelClass}>PHONE</div>
            <div className="text-[15.5px] font-bold">{contact.phone}</div>
          </a>
          <div className="rounded-[14px] border border-paper/[.14] p-6">
            <div className={labelClass}>SOCIALS</div>
            <div className="text-[15.5px] font-bold">{contact.social}</div>
          </div>
          <div className="rounded-[14px] border border-paper/[.14] p-6">
            <div className={labelClass}>LOCATION</div>
            <div className="text-[15.5px] font-bold">{contact.location}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-paper/10 pt-7">
          <Link href="/" className="flex items-center gap-2.5 no-underline">
            <Logo size={34} />
            <span className="stretch-118 text-xs font-extrabold tracking-[.14em] text-paper/70">
              SIGNAL VISUALS © {new Date().getFullYear()}
            </span>
          </Link>
          <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[.1em] text-paper/45">
            BRAND
            <span className="h-4 w-4 rounded border border-paper/20 bg-signal" title="#D82305" />
            #D82305
            <span className="h-4 w-4 rounded border border-paper/20 bg-ink" title="#050505" />
            #050505
            <span className="h-4 w-4 rounded border border-paper/20 bg-paper" title="#FEFEFE" />
            #FEFEFE
          </div>
        </div>
      </div>
    </footer>
  );
}
