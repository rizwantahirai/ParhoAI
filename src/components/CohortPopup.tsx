"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { COHORT, PRICES, pkr } from "@/data/pricing";
import { WA_LINK, WaIcon } from "./WhatsApp";

const KEY = "parhoai-cohort-popup-closed";

/** Whole days left to apply, counted against the end of applyByISO in Pakistan time (UTC+5). */
function daysLeft(): number {
  const end = new Date(`${COHORT.applyByISO}T23:59:59+05:00`).getTime();
  return Math.ceil((end - Date.now()) / 86_400_000);
}

/**
 * Next-cohort announcement shown when a visitor opens the site.
 * Closes with the × in the corner, the Escape key or a click outside, and stays
 * closed for the rest of that visit (sessionStorage), so it never follows them page to page.
 * Not shown on /apply, where it would only get in the way, or after applications close.
 */
export default function CohortPopup() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [days, setDays] = useState(0);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (path?.startsWith("/apply")) return;
    const d = daysLeft();
    if (d < 1) return;
    let closed = false;
    try { closed = sessionStorage.getItem(KEY) === "1"; } catch { /* storage blocked: show it */ }
    if (closed) return;
    setDays(d);
    const t = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(t);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    setOpen(false);
    try { sessionStorage.setItem(KEY, "1"); } catch {}
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/60 p-4 backdrop-blur-sm sm:items-center"
      onClick={close} role="presentation">
      <div role="dialog" aria-modal="true" aria-labelledby="cohort-title"
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-[460px] animate-rise overflow-hidden rounded-2xl bg-ink text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(0,214,166,0.28),transparent_70%)]" />

        <button ref={closeBtn} onClick={close} aria-label="Close"
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="relative p-7 sm:p-8">
          <p className="inline-flex items-center gap-2 rounded-full bg-jade-bright/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-jade-bright">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-jade-bright" /> Admissions open
          </p>
          <h2 id="cohort-title" className="mt-4 text-balance pr-8 font-serif text-[1.9rem] font-semibold leading-[1.15]">
            Next cohort starts {COHORT.starts}
          </h2>
          <p className="mt-3 text-[1.02rem] leading-relaxed text-white/75">
            Online classes in Urdu and English. You build real AI projects for your GitHub, in a cohort of at most 25 students.
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-white/[0.06] px-2 py-3">
              <div className="font-serif text-2xl font-semibold text-jade-bright">{days}</div>
              <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-white/55">{days === 1 ? "day left" : "days left"}</div>
            </div>
            <div className="rounded-lg bg-white/[0.06] px-2 py-3">
              <div className="font-serif text-2xl font-semibold">25</div>
              <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-white/55">seats max</div>
            </div>
            <div className="rounded-lg bg-white/[0.06] px-2 py-3">
              <div className="font-serif text-2xl font-semibold">Free</div>
              <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-white/55">to apply</div>
            </div>
          </div>

          <p className="mt-4 text-sm text-white/60">
            Diploma <span className="font-semibold text-white">{pkr(PRICES.diploma.monthly!.amount)}/month</span> for {PRICES.diploma.monthly!.months} months · Bootcamp{" "}
            <span className="font-semibold text-white">{pkr(PRICES.bootcamp.launch)}</span>. Launch prices; pay only after you are accepted.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/apply" onClick={close} className="btn-bright flex-1 justify-center">Apply by {COHORT.applyBy.split(" ").slice(1).join(" ")}</Link>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" onClick={close} className="btn-ghost-dark flex-1 justify-center"><WaIcon /> WhatsApp us</a>
          </div>
        </div>
      </div>
    </div>
  );
}
