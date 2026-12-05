import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { COHORT } from "@/data/pricing";
import PriceTag from "@/components/PriceTag";
import { DownloadButton, DownloadNote } from "@/components/DownloadPdf";
import ModuleList, { Mod } from "@/components/ModuleList";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Applied AI Engineering Diploma — 6 months from zero",
  description: "A six-month, 104-session diploma taking you from no computer science background to a shipping AI engineer. Online, taught in Urdu and English, nine projects and a deployed capstone.",
  openGraph: { url: "/diploma", title: "Applied AI Engineering Diploma — 6 months from zero", description: "A six-month, 104-session diploma taking you from no computer science background to a shipping AI engineer. Taught in Urdu and English, nine projects and a deployed capstone." },
};

/** Months 1–3: the diploma's own foundation stage. */
const FOUNDATION: Mod[] = [
  { n: "01", title: "Foundations", sub: "The computer stops being a mystery box.", sessions: "14 sessions",
    topics: ["Linux & the shell","Git & GitHub","Python fundamentals","Documentation"], project: "A command-line tool" },
  { n: "02", title: "Engineering", sub: "Stop writing scripts. Start writing software.", sessions: "12 sessions",
    topics: ["Collections","OOP","pytest & TDD","Type hints","Big-O & data structures"], project: "A tested, installable package" },
  { n: "03", title: "Data and the internet", sub: "Get data from anywhere to anywhere.", sessions: "14 sessions",
    topics: ["HTTP & networking","REST APIs","FastAPI","SQL & Postgres","NumPy & pandas"], project: "A pipeline that runs unattended" },
  { n: "04", title: "Machine learning", sub: "The classical toolkit still wins most real problems.", sessions: "12 sessions",
    topics: ["Math for ML","scikit-learn","Gradient boosting","Evaluation","Data leakage"], project: "End-to-end machine learning" },
];

/** Months 4–6: the bootcamp's six modules, taught in the same class as the bootcamp cohort. */
const ADVANCED: Mod[] = [
  { n: "05", title: "Production-grade ML", sub: "What separates a model that ships from one that does not.", sessions: "6 sessions",
    topics: ["Cost-based thresholds","Calibration","Leakage audits","Optuna","SHAP"], project: "A model that would survive review" },
  { n: "06", title: "Deep learning", sub: "Neural networks, without the magic.", sessions: "8 sessions",
    topics: ["PyTorch","Training loops","Optimizers & schedules","Mixed precision","Debugging runs"], project: "A trained network, from scratch" },
  { n: "07", title: "Computer Vision", sub: "Detection, video, and the edge.", sessions: "10 sessions",
    topics: ["OpenCV","CNNs","Transfer learning","YOLO","Segmentation","Tracking","ONNX & TensorRT"], project: "A vision system on live video" },
  { n: "08", title: "NLP and Transformers", sub: "Text, embeddings, fine-tuning.", sessions: "7 sessions",
    topics: ["Tokenization","Attention","Hugging Face","Fine-tuning","LoRA & QLoRA"], project: "A fine-tuned language model" },
  { n: "09", title: "Agentic AI and LLMs", sub: "RAG, tools, agents, guardrails.", sessions: "12 sessions",
    topics: ["Prompting","Structured output","Vector stores","RAG","LLM evaluation","Tool calling","Agents","Prompt injection"], project: "An agentic application" },
  { n: "10", title: "Production and capstone", sub: "MLOps, LLMOps, and shipping the thing.", sessions: "9 sessions",
    topics: ["Docker","Serving","CI/CD","Model registry","Drift","LLMOps tracing"], project: "Capstone — deployed, documented, defended" },
];

export default function Diploma() {
  return (
    <>
      <PageHead kicker="6 months · start from zero" title="Applied AI Engineering Diploma"
        lede="No computer science background required. Three months of foundations, then three months in the bootcamp class: 104 sessions from the terminal to a deployed agentic system, with nine projects and a capstone."
        price={<PriceTag program="diploma" dark note />}
        meta={[{k:"Next cohort",v:COHORT.startsShort},{k:"Duration",v:"6 months"},{k:"Sessions",v:"104"},{k:"Contact hours",v:"156"},{k:"Modules",v:"10"},{k:"Projects",v:"9 + 1"}]}
        actions={<>
          <Link href="/apply" className="btn-bright">Apply for the next cohort</Link>
          <DownloadButton slug="diploma" />
        </>} />

      <section className="py-20 sm:py-28">
        <div className="wrap grid gap-8 lg:grid-cols-3">
          {[
            { h: "Who this is for", b: "Anyone who can use a computer and read English technical text. No prior coding. Module 1 starts at the terminal." },
            { h: "What it takes", b: "Four sessions a week, ninety minutes each, plus six to eight hours of self-study. The self-study is not optional and we say so before you enrol. Our free 50-level Python course is ideal pre-work." },
            { h: "What you leave with", b: "Nine projects and a deployed capstone, all public and all defensible in an interview." },
          ].map(c => (
            <div key={c.h} className="border-l-2 border-jade pl-5">
              <h2 className="eyebrow">{c.h}</h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slateink">{c.b}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line py-20 sm:py-28">
        <div className="wrap">
          <p className="eyebrow">The curriculum</p>
          <h2 className="h2 mt-3 max-w-[24ch]">Ten modules in two stages. Each one ends in something you shipped.</h2>

          <div className="mt-12 flex items-baseline gap-4 border-b border-line pb-3">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-jade">Months 1–3</span>
            <h3 className="h3">Foundation stage · 52 sessions</h3>
          </div>
          <p className="mt-3 max-w-[64ch] text-[15px] leading-relaxed text-slateink">Diploma students only. Everything the bootcamp assumes you already know: the terminal, Git, Python, data, APIs and classical machine learning.</p>
          <ModuleList mods={FOUNDATION} />

          <div className="mt-16 flex items-baseline gap-4 border-b border-line pb-3">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-jade">Months 4–6</span>
            <h3 className="h3">Bootcamp stage · 52 sessions</h3>
          </div>
          <p className="mt-3 max-w-[64ch] text-[15px] leading-relaxed text-slateink">You join the <Link href="/bootcamp" className="font-semibold text-jade underline-offset-2 hover:underline">bootcamp</Link> class and learn alongside engineers who already code, through deep learning, computer vision, NLP, agents and production.</p>
          <ModuleList mods={ADVANCED} />
          <DownloadNote slug="diploma" what="Full session-by-session outline, all 104 sessions, with every project brief." />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
