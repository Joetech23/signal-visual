"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";

const links = [
  { href: "/work", label: "WORK" },
  { href: "/about", label: "ABOUT" },
  { href: "/services", label: "SERVICES" },
  { href: "/#approach", label: "APPROACH" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on navigation
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-paper/[.08] bg-ink/[.82] px-6 py-[18px] backdrop-blur-xl md:px-10">
        <Link href="/" className="flex items-center gap-3 text-paper no-underline">
          <Logo size={40} />
          <span className="stretch-118 text-sm font-extrabold tracking-[.14em]">
            SIGNAL&nbsp;VISUALS
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-[13px] font-semibold tracking-[.1em] no-underline transition-colors hover:text-signal ${
                pathname === l.href ? "text-signal" : "text-paper/[.72]"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-full bg-signal px-5 py-2.5 text-[13px] font-bold tracking-[.1em] text-paper no-underline transition-all hover:-translate-y-px hover:bg-paper hover:text-ink"
          >
            CONTACT
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`block h-0.5 w-6 bg-paper transition-transform ${
              open ? "translate-y-1 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-paper transition-transform ${
              open ? "-translate-y-1 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-ink px-8 md:hidden"
          >
            {[{ href: "/", label: "HOME" }, ...links, { href: "/contact", label: "CONTACT" }].map(
              (l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="stretch-120 block border-b border-paper/10 py-4 text-4xl font-black uppercase tracking-tight text-paper no-underline transition-colors hover:text-signal"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              )
            )}
            <p className="mt-8 font-mono text-xs tracking-[.14em] text-paper/45">
              LIVE FROM ABUJA, NIGERIA
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
