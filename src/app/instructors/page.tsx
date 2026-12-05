import type { Metadata } from "next";
import InstructorGrid from "@/components/InstructorGrid";
import PageHead from "@/components/PageHead";
import CtaBand from "@/components/CtaBand";
import { INSTRUCTORS } from "@/data/programs";

export const metadata: Metadata = {
  title: "Instructors",
  description: "The engineers who teach at ParhoAI — a collective 33+ years of industry experience in computer vision, machine learning and production systems.",
  openGraph: { url: "/instructors", title: "Instructors", description: "The engineers who teach at ParhoAI — a collective 33+ years of industry experience in computer vision, machine learning and production systems." },
};

export default function Instructors() {
  return (
    <>
      <PageHead kicker="Who teaches" title="Instructors"
        lede="Practising engineers with university degrees, not career trainers. A collective 33+ years of industry experience in computer vision, machine learning and production systems that other people depend on."
        meta={[{k:"Instructors",v:"6"},{k:"Collective experience",v:"33+ years"},{k:"Language",v:"Urdu + English"}]} />

      <section className="py-20 sm:py-28">
        <div className="wrap">
          <p className="lede max-w-[64ch]">
            Everyone who teaches here builds production software and AI systems for a living.
            The curriculum is the work, taught by people still doing it — which is why there
            are modules on tracking, RTSP streams and drift monitoring at all. Those are the
            things that break in production, and you only learn them by having them break on you.
          </p>

          <div className="mt-14">
            <InstructorGrid people={INSTRUCTORS} />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
