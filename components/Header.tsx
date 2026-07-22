"use client";

import { useState } from "react";
import { campaign } from "@/lib/campaign";

/* Nav targets are homepage anchors for now; switch to routes as pages ship (docs/06). */
const navItems = [
  { label: "The Case", href: "#the-case" },
  { label: "Meet Tari-ere", href: "#meet" },
  { label: "Agenda", href: "#agenda" },
  { label: "Our Wards", href: "#wards" },
  { label: "Voter Info", href: "#register" },
];

function Wordmark() {
  return (
    <a href="#top" className="group flex flex-col leading-none">
      <span className="font-display text-[1.15rem] font-bold tracking-tight text-ink">
        TARI
        <span
          aria-hidden="true"
          className="mx-[3px] inline-block h-[3px] w-[14px] -translate-y-[5px] -skew-y-6 rounded-full bg-gold transition-colors group-hover:bg-gold-deep"
        />
        ERE J.K GITA
      </span>
      <span className="eyebrow mt-1 text-[0.6rem] tracking-[0.14em] text-delta">
        For {campaign.race.constituency}
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-5 lg:px-8">
        <Wordmark />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.9rem] font-medium text-ink/80 transition-colors hover:text-delta"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#join"
            className="inline-flex min-h-10 items-center rounded-[4px] bg-gold px-5 text-[0.78rem] font-semibold uppercase tracking-[0.09em] text-ink transition-all hover:-translate-y-px hover:bg-gold-deep"
          >
            Join the Movement
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] lg:hidden"
        >
          <span
            className={`h-[2px] w-6 bg-ink transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span className={`h-[2px] w-6 bg-ink ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-[2px] w-6 bg-ink transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu — full-screen ink overlay, CTAs pinned at the bottom (docs/06) */}
      {open && (
        <div className="fixed inset-0 top-[68px] z-30 flex flex-col bg-ink lg:hidden">
          <nav
            className="flex flex-1 flex-col gap-1 overflow-y-auto px-6 pt-8"
            aria-label="Mobile"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-cream/10 py-4 font-display text-[1.6rem] font-medium text-cream transition-colors hover:text-gold-pale"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-3 border-t border-cream/15 p-6">
            <a
              href="#join"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-12 items-center justify-center rounded-[4px] bg-gold px-6 text-[0.8125rem] font-semibold uppercase tracking-[0.09em] text-ink"
            >
              Join the Movement
            </a>
            <a
              href="#tell-tariere"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-12 items-center justify-center rounded-[4px] border-[1.5px] border-cream/80 px-6 text-[0.8125rem] font-semibold uppercase tracking-[0.09em] text-cream"
            >
              Tell Tari-ere
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
