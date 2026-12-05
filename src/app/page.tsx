import Hero from "@/components/Hero";
import Credibility from "@/components/Credibility";
import Programs from "@/components/Programs";
import { MeetInstructors } from "@/components/InstructorGrid";
import { INSTRUCTORS } from "@/data/programs";
import FreePython from "@/components/FreePython";
import Difference from "@/components/Difference";
import Builds from "@/components/Builds";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <Credibility />
      <MeetInstructors people={INSTRUCTORS} />
      <Programs />
      <FreePython />
      <Difference />
      <Builds />
      <Faq />
      <CtaBand />
    </>
  );
}
