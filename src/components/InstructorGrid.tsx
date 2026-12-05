import Image from "next/image";
import Link from "next/link";
import type { Instructor } from "@/data/programs";

function LinkedIn() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.75-1.95 4 0 4.4 2.4 4.4 5.6V21h-4v-5.3c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9z" />
    </svg>
  );
}
function Cap() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" />
    </svg>
  );
}
function Case() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M3 13h18" />
    </svg>
  );
}

/** "6 years · ML & Data Science" → { years: "6 years", field: "ML & Data Science" }. No years given → years is null. */
function splitExp(exp: string) {
  const [first, ...rest] = exp.split(" · ");
  return /year/i.test(first) ? { years: first, field: rest.join(" · ") } : { years: null, field: exp.replace(/ · /g, ", ") };
}

function Card({ p, compact }: { p: Instructor; compact: boolean }) {
  const { years, field } = splitExp(p.exp);
  const companies = p.prev.split(" · ");
  const degrees = p.edu.split(" · ");
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-[0_18px_44px_-24px_rgba(8,13,18,0.30)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper-100">
        <Image src={`/team/${p.slug}.jpg`} alt={`${p.name}, ${p.role}`} fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px" className="object-cover object-top" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-jade">{p.role}</p>
        <h3 className="mt-1.5 font-serif text-[1.6rem] font-semibold leading-tight">{p.name}</h3>

        <div className="mt-5 grid gap-3">
          <div className="rounded-lg bg-paper-100 p-3.5">
            <p className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-jade-dark"><Cap /> Academic</p>
            <ul className="mt-1.5 space-y-0.5 text-[14px] font-medium leading-snug text-ink">
              {degrees.map(d => <li key={d}>{d}</li>)}
            </ul>
          </div>
          <div className="rounded-lg bg-jade-soft p-3.5">
            <p className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-jade-dark"><Case /> Industry</p>
            <p className="mt-1.5 text-[14px] leading-snug text-ink">
              {years && <span className="font-semibold">{years} · </span>}{field}
            </p>
            <p className="mt-1 text-[13px] leading-snug text-slateink">{companies.join(" · ")}</p>
          </div>
        </div>

        {!compact && (
          <>
            <p className="mt-5 text-[15px] leading-relaxed text-slateink">{p.bio}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {p.teaches.map(t => (
                <li key={t} className="rounded-md border border-line px-2.5 py-1 text-[12px] font-medium text-slateink">{t}</li>
              ))}
            </ul>
          </>
        )}

        {p.linkedin && (
          <a href={p.linkedin} target="_blank" rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-2 self-start pt-5 font-mono text-[12px] font-semibold text-jade hover:text-jade-dark">
            <LinkedIn /> LinkedIn profile
          </a>
        )}
      </div>
    </article>
  );
}

/** All instructors at once: degree and industry experience side by side on every card. */
export default function InstructorGrid({ people, compact = false }: { people: Instructor[]; compact?: boolean }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {people.map(p => <Card key={p.slug} p={p} compact={compact} />)}
    </div>
  );
}

/** Homepage section: the team is the main reason to choose ParhoAI. */
export function MeetInstructors({ people }: { people: Instructor[] }) {
  return (
    <section className="sect border-b border-line bg-paper">
      <div className="wrap">
        <p className="eyebrow">Your instructors</p>
        <h2 className="h2 mt-4 max-w-[24ch]">University-trained. Industry-proven. Teaching what they do every day.</h2>
        <p className="lede mt-5 max-w-[62ch]">
          Degrees in engineering and computer science, three at master&rsquo;s level, and a collective 33+ years
          building AI and software for real companies. Theory from people who studied it; practice from people who ship it.
        </p>
        <div className="mt-14"><InstructorGrid people={people} compact /></div>
        <Link href="/instructors" className="btn-ghost mt-10">Read about each instructor</Link>
      </div>
    </section>
  );
}
