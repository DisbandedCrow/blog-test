import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Clock, Tag, Linkedin, Twitter, Facebook, Mail, Link as LinkIcon } from "lucide-react";
import { useNavigate } from "react-router";
import heroImg from "../../imports/top_image.jpg";
import ryanKaminskiImg from "../../imports/image-22.png";
import coachingHeroImg from "../../imports/two_people_talking_to_each_other_with_amplifiers.png";
import annaVsImg from "../../imports/anna_vs.jpg";
import table1Img from "../../imports/table_1.jpg";
import table2Img from "../../imports/table_2.jpg";
import table3Img from "../../imports/image-19.png";
import table4Img from "../../imports/table_4.jpg";
import table5Img from "../../imports/table_5.jpg";
import bottomImg from "../../imports/bottom_image.jpg";

const HERO_IMAGE = heroImg;
const TRUST_TRANSPARENCY_IMG = "https://images.unsplash.com/photo-1756908992154-c8a89f5e517f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGRpZ2l0YWwlMjBjaXJjdWl0JTIwYm9hcmQlMjBibHVlJTIwdGVjaG5vbG9neSUyMGRhcmslMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3NzY3MTYzNHww&ixlib=rb-4.1.0&q=80&w=1080";

const V = { fontFamily: "Verdana, sans-serif" } as const;

function SocialShare({ title, url }: { title: string; url: string }) {
  const [showShare, setShowShare] = useState(false);
  const shareUrl = encodeURIComponent(url);
  const shareTitle = encodeURIComponent(title);

  useEffect(() => {
    const handleScroll = () => setShowShare(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyLink = () => {
    const textArea = document.createElement("textarea");
    textArea.value = url;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try { document.execCommand("copy"); } catch (err) { console.error(err); }
    textArea.remove();
  };

  const socialLinks = [
    { name: "LinkedIn", icon: Linkedin, url: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, color: "#0077B5" },
    { name: "Twitter", icon: Twitter, url: `https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`, color: "#1DA1F2" },
    { name: "Facebook", icon: Facebook, url: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, color: "#1877F2" },
    { name: "Email", icon: Mail, url: `mailto:?subject=${shareTitle}&body=Check out this article: ${shareUrl}`, color: "#5889D4" },
  ];

  const btnBase = { background: "#F7F8FA", border: "1px solid rgba(88,137,212,0.15)" } as const;

  return (
    <>
      {showShare && (
        <div className="hidden lg:block fixed right-8 top-1/2 -translate-y-1/2 z-20">
          <div className="flex flex-col gap-3">
            <p style={{ ...V, fontSize: "10px", color: "#506581", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "4px" }}>Share</p>
            {socialLinks.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${s.name}`}
                className="w-10 h-10 flex items-center justify-center transition-all duration-300" style={btnBase}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = s.color; (e.currentTarget as HTMLElement).style.borderColor = s.color; const ic = e.currentTarget.querySelector("svg"); if (ic) (ic as SVGElement).style.color = "#fff"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#F7F8FA"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.15)"; const ic = e.currentTarget.querySelector("svg"); if (ic) (ic as SVGElement).style.color = "#506581"; }}>
                <s.icon className="w-4 h-4 transition-colors duration-300" style={{ color: "#506581" }} />
              </a>
            ))}
            <button onClick={handleCopyLink} aria-label="Copy link" className="w-10 h-10 flex items-center justify-center transition-all duration-300" style={btnBase}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#5889D4"; (e.currentTarget as HTMLElement).style.borderColor = "#5889D4"; const ic = e.currentTarget.querySelector("svg"); if (ic) (ic as SVGElement).style.color = "#fff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#F7F8FA"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.15)"; const ic = e.currentTarget.querySelector("svg"); if (ic) (ic as SVGElement).style.color = "#506581"; }}>
              <LinkIcon className="w-4 h-4 transition-colors duration-300" style={{ color: "#506581" }} />
            </button>
          </div>
        </div>
      )}
      <div className="lg:hidden flex items-center justify-center gap-3 py-6 border-t border-b" style={{ borderColor: "rgba(88,137,212,0.12)" }}>
        <p style={{ ...V, fontSize: "11px", color: "#506581", letterSpacing: "0.1em", textTransform: "uppercase" }}>Share:</p>
        {socialLinks.map((s) => (
          <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${s.name}`}
            className="w-9 h-9 flex items-center justify-center transition-all duration-300" style={btnBase}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = s.color; (e.currentTarget as HTMLElement).style.borderColor = s.color; const ic = e.currentTarget.querySelector("svg"); if (ic) (ic as SVGElement).style.color = "#fff"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#F7F8FA"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.15)"; const ic = e.currentTarget.querySelector("svg"); if (ic) (ic as SVGElement).style.color = "#506581"; }}>
            <s.icon className="w-3.5 h-3.5 transition-colors duration-300" style={{ color: "#506581" }} />
          </a>
        ))}
        <button onClick={handleCopyLink} aria-label="Copy link" className="w-9 h-9 flex items-center justify-center transition-all duration-300" style={btnBase}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#5889D4"; (e.currentTarget as HTMLElement).style.borderColor = "#5889D4"; const ic = e.currentTarget.querySelector("svg"); if (ic) (ic as SVGElement).style.color = "#fff"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#F7F8FA"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.15)"; const ic = e.currentTarget.querySelector("svg"); if (ic) (ic as SVGElement).style.color = "#506581"; }}>
          <LinkIcon className="w-3.5 h-3.5 transition-colors duration-300" style={{ color: "#506581" }} />
        </button>
      </div>
    </>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-12 mb-5" style={{ ...V, fontSize: "26px", color: "#5889D4", letterSpacing: "0.01em" }}>
      {children}
    </h2>
  );
}

function SubsectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-8 mb-4" style={{ ...V, fontSize: "20px", color: "#000022" }}>
      {children}
    </h3>
  );
}

function Body({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mb-5 leading-relaxed ${className}`} style={{ ...V, fontSize: "16px", color: "#202328" }}>
      {children}
    </p>
  );
}

function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="w-full my-6 flex flex-col items-center justify-center rounded-md gap-2"
      style={{ minHeight: "160px", background: "#F7F8FA", border: "1px dashed rgba(88,137,212,0.35)" }}>
      <p style={{ ...V, fontSize: "11px", color: "rgba(88,137,212,0.5)", letterSpacing: "0.14em", textTransform: "uppercase" }}>Image coming soon</p>
      <p style={{ ...V, fontSize: "12px", color: "#506581" }}>{label}</p>
    </div>
  );
}

export function BlogPostWhyAI() {
  const navigate = useNavigate();
  const postUrl = typeof window !== "undefined" ? window.location.href : "https://meetanna.com/blog/why-your-favorite-ai-cant-do-what-anna-does";
  const postTitle = "Why Your Favorite AI Can't Do What Anna Does";

  return (
    <div className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className="relative bg-[#000022] pt-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: `linear-gradient(rgba(88,137,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(88,137,212,1) 1px, transparent 1px)`, backgroundSize: "80px 80px" }} />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 70% at 60% 50%, rgba(245,211,72,0.06) 0%, transparent 70%)" }} />

        <div className="relative z-10 container mx-auto px-6">
          <button onClick={() => navigate("/blog")}
            className="flex items-center gap-2 mt-6 mb-10 transition-all duration-200 group"
            style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.45)", letterSpacing: "0.1em", background: "none", border: "none", cursor: "pointer" }}>
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            Back to Blog
          </button>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] px-3 py-1 rounded-md"
              style={{ ...V, color: "var(--category-ai-color)", background: "var(--category-ai-bg)", border: "1px solid var(--category-ai-border)" }}>
              <Tag className="w-2.5 h-2.5" />
              AI in Contact Centers
            </span>
            <span className="inline-flex items-center gap-1.5" style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>
              <Clock className="w-3 h-3" />
              10 min read
            </span>
            <span style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>June 15, 2026</span>
          </div>

          <h1 className="text-white leading-tight mb-4" style={{ ...V, fontSize: "clamp(26px, 4vw, 44px)", maxWidth: "820px" }}>
            Why Your Favorite AI Can't Do What Anna Does
          </h1>
          <p className="mb-10" style={{ ...V, fontSize: "18px", color: "rgba(255,255,255,0.55)", maxWidth: "680px", lineHeight: "1.6" }}>
            The Data Behind Specialization vs. Scale in Contact Center QA
          </p>

          <div className="flex items-center gap-3 pb-12">
            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0" style={{ border: "2px solid rgba(88,137,212,0.5)" }}>
              <img src={ryanKaminskiImg} alt="Ryan Kaminski" className="w-full h-full object-cover" style={{ objectPosition: "center 15%" }} />
            </div>
            <div>
              <p style={{ ...V, fontSize: "13px", color: "rgba(255,255,255,0.85)" }}>Ryan Kaminski</p>
              <p style={{ ...V, fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>Head of Data &amp; AI, Anna</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Full-width hero image ── */}
      <div className="relative w-screen overflow-hidden" style={{ height: "clamp(240px, 40vw, 480px)", marginLeft: "calc(-50vw + 50%)" }}>
        <img src={HERO_IMAGE} alt="AI chat interface on a laptop" className="w-full h-full object-cover" style={{ objectPosition: "center center" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,34,0.35) 0%, transparent 40%, rgba(0,0,34,0.2) 100%)" }} />
      </div>

      {/* ── Article body ── */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-[720px] mx-auto">

            <SocialShare title={postTitle} url={postUrl} />

            {/* Opening */}
            <SectionHeading>The Question Everyone Is Asking</SectionHeading>
            <Body>
              By now, most quality assurance leaders have heard some version of the same question:
            </Body>
            <div
              className="mx-[-24px] sm:mx-0"
              style={{ marginTop: "8px", marginBottom: "32px", padding: "32px", background: "#000022", borderLeft: "4px solid #F5D348" }}
            >
              <p style={{ ...V, fontSize: "18px", color: "#FFFFFF", lineHeight: "1.6", fontStyle: "italic" }}>
                "Can't we just use ChatGPT for this?"
              </p>
            </div>
            <Body>
              It is a fair question. The tools are powerful, widely available, and — by all accounts — impressively capable across a remarkable range of tasks. So we tested it. We also tested Claude, Llama, DeepSeek, Nemotron, and Gemma. Six of the world's most advanced and well-resourced foundation models, evaluated against the same 20,000+ human-validated gold standard dataset across 15 critical contact center behaviors.
            </Body>

            {/* Pull quote callout */}
            <Body>
              "The results were illuminating. If by 'illuminating' you mean the kind of light a floodlamp provides when you discover something you really would have preferred not to."
            </Body>

            <Body>
              This post summarizes what we found, why it happened, and what it means for organizations that are using — or considering using — general-purpose AI for contact center quality management.
            </Body>

            {/* What Anna Actually Does */}
            <SectionHeading>What Anna Actually Does</SectionHeading>
            <Body>
              Before we get to the comparison, a brief orientation. Anna is not a general-purpose language model with a quality assurance prompt bolted on. She is a purpose-built behavioral scoring system developed exclusively for contact center environments, built on 30 years of behavioral science and operational data.
            </Body>
            <p className="mb-4" style={{ ...V, fontSize: "15px", color: "#000022" }}>Key characteristics of the Anna platform:</p>
            <ul className="mb-6 space-y-3">
              {[
                "150+ specialized behavioral models running in concert, each trained for a specific quality dimension",
                "A minimum production F1 score of 85% — 21 percentage points above the industry standard of 70%",
                "Multi-sensory architecture: Anna analyzes prosody, silence patterns, emotion trajectories, diarization, pace, and temporal context — not just transcribed text",
                "200+ pretrained models validated against over 20,000 expert human assessments",
                "A single, universal behavioral definition per category across all clients — enabling compounding accuracy over time",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="shrink-0 mt-1 w-1.5 h-1.5 rounded-full" style={{ background: "#5889D4", marginTop: "7px" }} />
                  <span style={{ ...V, fontSize: "15px", color: "#506581", lineHeight: "1.7" }}>{item}</span>
                </li>
              ))}
            </ul>
            <Body>
              Top-performing categories include Compliance at 95.7% F1, Demeanor at 94.5%, and Sentiment at 93.6%. These are not aspirational benchmarks. They are production figures.
            </Body>

            {/* Head-to-Head */}
            <SectionHeading>The Head-to-Head: Anna vs. Six Foundation Models</SectionHeading>
            <Body>
              The evaluation used the same dataset, the same criteria, and the same gold standard for every model. No adjustments for difficulty. No curated subsets. Just the real-world behaviors that contact center QA programs care about most.
            </Body>
            <Body>The competing models were:</Body>
            <img src={annaVsImg} alt="Anna vs competing foundation models comparison table" style={{ display: "block", width: "100%", height: "auto", marginBottom: "24px" }} />

            <SectionHeading>Core Accuracy: Precision, Recall, and F1 Score</SectionHeading>
            <Body>
              F1 score is the harmonic mean of precision and recall — the standard measure of how well a model identifies what it should, without flooding results with false positives.
            </Body>
            <Body>
              Anna's F1 of 0.898 is more than double the best-performing generic model.
            </Body>
            <figure style={{ margin: "0 0 24px" }}>
              <img src={table1Img} alt="Table 1: F1 Score Comparison — Anna vs. Six Foundation Models" style={{ display: "block", width: "100%", height: "auto" }} />
              <figcaption style={{ ...V, fontSize: "12px", color: "#506581", marginTop: "8px", lineHeight: "1.6" }}>
                Table 1: F1 Score Comparison — Anna vs. Six Foundation Models (20,000+ human-validated interactions, 15 behaviors)
              </figcaption>
            </figure>
            <Body>
              To put the recall figures in practical terms: for every 1,000 actual defects, Anna catches 934. Anthropic catches 296. Meta catches 51. The gap is not a rounding error. It is a fundamentally different class of tool.
            </Body>

            {/* Defect Escape Rate */}
            <SectionHeading>The Defect Escape Rate: What Actually Gets Through</SectionHeading>
            <Body>
              The defect escape rate measures the share of real quality failures that a model misses entirely — the ones that make it through scoring as acceptable, and never trigger a coaching conversation. This is arguably the most operationally important metric in QA.
            </Body>
            <figure style={{ margin: "0 0 24px" }}>
              <img src={table2Img} alt="Table 2: Defect Escape Rate by Model" style={{ display: "block", width: "100%", height: "auto" }} />
              <figcaption style={{ ...V, fontSize: "12px", color: "#506581", marginTop: "8px", lineHeight: "1.6" }}>
                Table 2: Defect Escape Rate by Model — share of real quality failures scored as acceptable
              </figcaption>
            </figure>
            <Body>
              OpenAI returns a "Meets Expectations" score 96.8% of the time when a human expert would have flagged a coaching opportunity. Meta does so 97.4% of the time. They are not simply making errors. They are making errors with remarkable consistency and considerable confidence.
            </Body>

            {/* Systematic Positive Bias */}
            <SectionHeading>The Systematic Positive Bias Problem</SectionHeading>
            <>
              <Body>
                Every generic model in this study exhibits a significant positive bias — a tendency to score interactions as passing at dramatically higher rates than human experts do. The gold standard "Meets Expectations" rate, established by trained human reviewers, is 38%. The models see things rather differently.
              </Body>
              <figure style={{ margin: "0 0 24px" }}>
                <img src={table3Img} alt="Table 3: Meets Expectations Scoring Rate vs. Gold Standard" style={{ display: "block", width: "100%", height: "auto" }} />
                <figcaption style={{ ...V, fontSize: "12px", color: "#506581", marginTop: "8px", lineHeight: "1.6" }}>
                  Table 3: "Meets Expectations" Scoring Rate vs. Gold Standard (Human-validated baseline: 38%)
                </figcaption>
              </figure>
            </>
            <Body>
              Nvidia concluded that 84% of interactions met expectations when the actual validated rate is 38%. That is not a quality assurance system. That is a system that has learned to find the best in everyone, which is a genuinely admirable quality in a mentor, and a rather significant liability in a QA tool.
            </Body>

            {/* Severe Defect Detection */}
            <SectionHeading>Severe Defect Detection: The Interactions That Matter Most</SectionHeading>
            <Body>
              Not all quality failures are equal. Some interactions contain behaviors severe enough to warrant immediate intervention. The table below shows how many coaching opportunities and "Unacceptable" behaviors each model identifies per 1,000 interactions.
            </Body>
            <figure style={{ margin: "0 0 24px" }}>
              <img src={table4Img} alt="Table 4: Severe Defect Detection per 1,000 Interactions" style={{ display: "block", width: "100%", height: "auto" }} />
              <figcaption style={{ ...V, fontSize: "12px", color: "#506581", marginTop: "8px", lineHeight: "1.6" }}>
                Table 4: Severe Defect Detection per 1,000 Interactions — coaching opportunities and "Unacceptable" behaviors identified
              </figcaption>
            </figure>
            <Body>
              Google identified zero "Unacceptable" behaviors per 1,000 interactions. Zero. The most serious quality failures — the ones that most urgently require intervention — were entirely invisible. This is worth sitting with for a moment.
            </Body>

            {/* Why They All Fail */}
            <SectionHeading>Why They All Fail — The Root Causes</SectionHeading>
            <Body>
              The six models in this study represent billions of dollars in research investment, trained on essentially all of the text that humanity has made publicly available. They are not failing because they are poorly designed. They are failing because contact center behavioral scoring is a domain-specific problem, and general knowledge does not substitute for specialized expertise. Five structural reasons explain the pattern:
            </Body>

            <ul className="mb-6 space-y-3">
              {[
                { label: "The Politeness Trap", body: "Generic models associate polite language with quality. An agent who says \"I'd be happy to help\" and then transfers without resolving the issue receives a favorable score because the words sound cooperative. Anna evaluates behavioral execution, not vocabulary." },
                { label: "The Knowledge Gap", body: "Anna's behavioral compendium represents 30 years of accumulated domain expertise that does not exist in any public training corpus. You cannot instruct a general model to apply knowledge it was never given." },
                { label: "Training Data Mismatch", body: "Foundation models were trained on Reddit discussions, Wikipedia articles, and code repositories. Anna was trained on hundreds of thousands of expert-scored contact center interactions linked to measurable customer outcomes. These are genuinely different kinds of preparation." },
                { label: "Transcript-Only Limitations", body: "Foundation models process text. Anna processes prosody, silence, emotional trajectory, diarization, pace, and temporal patterns in addition to transcripts. A great deal of what matters in a contact center interaction is not captured in the words alone." },
                { label: "The Single-Definition Advantage", body: "Anna uses one universal behavioral definition per category across all clients. This enables massive training data accumulation and compounding accuracy improvements over time. Generic models, by contrast, are general-purpose by design — which means they are not accumulating expertise in any specific area." },
              ].map((item) => (
                <li key={item.label} className="flex gap-3 items-start">
                  <span className="shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: "#5889D4", marginTop: "9px" }} />
                  <span style={{ ...V, fontSize: "15px", color: "#506581", lineHeight: "1.7" }}>
                    <strong style={{ color: "#000022" }}>{item.label}.</strong> {item.body}
                  </span>
                </li>
              ))}
            </ul>

            {/* Major pull quote */}
            <div
              className="mx-[-24px] sm:mx-0"
              style={{ marginTop: "40px", marginBottom: "40px", padding: "32px", background: "#000022", borderLeft: "4px solid #F5D348" }}
            >
              <p style={{ ...V, fontSize: "18px", color: "#FFFFFF", lineHeight: "1.6" }}>
                "The failure of generic models is not a prompting problem, not a model selection problem, and not a scale problem. It is a specialization problem."
              </p>
            </div>

            {/* Fairness and Bias */}
            <SectionHeading>Fairness and Bias: Accuracy Alone Is Not Enough</SectionHeading>
            <Body>
              A high-accuracy scoring system that disadvantages certain demographic groups is not a solution — it is a different problem. Anna's fairness evaluation uses Standardized Parity Difference (SPD) across all relevant demographic dimensions, with all results required to pass the EEOC Four-Fifths Rule.
            </Body>
            <p className="mb-4" style={{ ...V, fontSize: "15px", color: "#000022" }}>The production results:</p>
            <ul className="mb-6 space-y-3">
              {[
                "Gender SPD: 0.1% — virtually perfect parity",
                "Onshore vs. Offshore: -6.9% SPD, which actually reflects a slight scoring advantage for offshore agents",
                "All dimensions pass the EEOC Four-Fifths Rule",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: "#5889D4", marginTop: "9px" }} />
                  <span style={{ ...V, fontSize: "15px", color: "#506581", lineHeight: "1.7" }}>{item}</span>
                </li>
              ))}
            </ul>
            <Body>
              These results are not claimed as marketing language. They are measured, documented, and validated.
            </Body>

            {/* Business Case */}
            <SectionHeading>The Business Case: What This Costs at Scale</SectionHeading>
            <Body>
              At this point, the performance gap is clear. The practical question is: what does it actually cost to use a generic model instead of Anna?
            </Body>
            <Body>
              The following projections are based on 1 million monthly interactions with a 60% true defect rate — a reasonable baseline for a large enterprise contact center. They assume a standard customer churn model and average lifetime value calculations.
            </Body>
            <figure style={{ margin: "0 0 24px" }}>
              <img src={table5Img} alt="Table 5: Business Impact at Enterprise Scale" style={{ display: "block", width: "100%", height: "auto" }} />
              <figcaption style={{ ...V, fontSize: "12px", color: "#506581", marginTop: "8px", lineHeight: "1.6" }}>
                Table 5: Business Impact at Enterprise Scale — 1M monthly interactions, 60% true defect rate
              </figcaption>
            </figure>
            <Body>
              To be clear: these figures represent the difference between using a specialized system and using a generic one. The $450M–$635M range is not the total cost of poor QA. It is the incremental cost of choosing the wrong tool. That distinction is important. It means the exposure is measurable, avoidable, and entirely a function of tool selection.
            </Body>

            {/* Bottom Line */}
            <SectionHeading>The Bottom Line</SectionHeading>
            <img src={bottomImg} alt="The bottom line" style={{ display: "block", width: "100%", height: "auto", marginBottom: "24px" }} />
            <Body>
              The companies behind the models in this study are building extraordinary technology. They are solving problems of enormous complexity and scope. The fact that their models are not well-suited for contact center behavioral scoring is not a criticism of those models. It is an observation about the nature of specialization.
            </Body>

            <div
              className="mx-[-24px] sm:mx-0"
              style={{ marginTop: "40px", marginBottom: "40px", padding: "32px", background: "#000022", borderLeft: "4px solid #F5D348" }}
            >
              <p style={{ ...V, fontSize: "18px", color: "#FFFFFF", lineHeight: "1.6" }}>
                Foundation models know a little about everything. Anna knows everything about one thing.
              </p>
            </div>

            <Body>
              For QA leaders evaluating how AI fits into their programs, the data from this study suggests a straightforward principle: the right tool for a specialized job is a specialized tool. That was true before the current AI cycle, and the benchmark results presented here suggest it remains true within it.
            </Body>
            <Body>
              If you'd like to see Anna evaluated against your own interactions and your own gold standard, we're happy to set that up.
            </Body>

            {/* Whitepaper + CTA banner */}
            <div className="mt-10 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              style={{ background: "linear-gradient(135deg, rgba(88,137,212,0.08) 0%, rgba(189,221,141,0.08) 100%)", border: "1px solid rgba(88,137,212,0.2)" }}>
              <div>
                
                
                <p style={{ ...V, fontSize: "13px", color: "#506581", marginTop: "4px" }}>To learn more or schedule a live evaluation against your own data, contact Anna.</p>
              </div>
              <a href="/"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 transition-all duration-300"
                style={{ ...V, fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", background: "#5889D4", color: "#fff", textDecoration: "none" }}
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/");
                  setTimeout(() => { const el = document.getElementById("contact-form"); if (el) el.scrollIntoView({ block: "start" }); }, 100);
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#4779C4"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#5889D4"; }}>
                Let's connect <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="mt-10 pt-10" style={{ borderTop: "1px solid rgba(88,137,212,0.15)" }} />

          </div>
        </div>
      </section>

      {/* ── Related Articles ── */}
      <section className="py-16 sm:py-20" style={{ background: "#F7F8FA", borderTop: "1px solid rgba(88,137,212,0.1)" }}>
        <div className="container mx-auto px-6">
          <div className="max-w-[720px] mx-auto">
            <div className="flex items-center gap-4 mb-10">
              <p style={{ ...V, fontSize: "11px", color: "#506581", letterSpacing: "0.18em", textTransform: "uppercase" }}>Related Reading</p>
              <div className="flex-1 h-px" style={{ background: "rgba(88,137,212,0.15)" }} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Trust & Transparency */}
              <article className="group cursor-pointer flex flex-col gap-0 overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: "#fff", border: "1px solid rgba(88,137,212,0.12)", boxShadow: "0 2px 12px rgba(0,0,34,0.05)" }}
                onClick={() => { window.scrollTo(0, 0); navigate("/blog/trust-transparency-agentic-ai"); }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(88,137,212,0.14)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.28)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,34,0.05)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.12)"; }}>
                <div className="relative overflow-hidden w-full" style={{ height: "160px" }}>
                  <img src={TRUST_TRANSPARENCY_IMG} alt="Trust and Transparency in Agentic AI" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 70%, rgba(0,0,34,0.08) 100%)" }} />
                </div>
                <div className="flex flex-col justify-between p-5 flex-1">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.13em] px-2.5 py-1 mb-3 rounded-md" style={{ ...V, color: "var(--category-ai-color)", background: "var(--category-ai-bg)", border: "1px solid var(--category-ai-border)" }}>
                      <Tag className="w-2.5 h-2.5" /> AI in Contact Centers
                    </span>
                    <p style={{ ...V, fontSize: "14px", color: "#000022", lineHeight: "1.55", marginBottom: "8px" }}>
                      Trust &amp; Transparency in Agentic AI for Contact Centers
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4" style={{ borderTop: "1px solid rgba(88,137,212,0.1)" }}>
                    <span style={{ ...V, fontSize: "11px", color: "#506581" }}>Lisa DeFalco &nbsp;·&nbsp; Apr 22, 2026</span>
                    <span className="flex items-center gap-1.5 transition-all duration-300 group-hover:gap-2.5" style={{ ...V, fontSize: "11px", color: "#5889D4" }}>
                      Read <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </article>

              {/* Coaching ROI */}
              <article className="group cursor-pointer flex flex-col gap-0 overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: "#fff", border: "1px solid rgba(88,137,212,0.12)", boxShadow: "0 2px 12px rgba(0,0,34,0.05)" }}
                onClick={() => { window.scrollTo(0, 0); navigate("/blog/maximizing-coaching-program-roi"); }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(88,137,212,0.14)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.28)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,34,0.05)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.12)"; }}>
                <div className="relative overflow-hidden w-full" style={{ height: "160px" }}>
                  <img src={coachingHeroImg} alt="Maximizing Your Coaching Program ROI" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 70%, rgba(0,0,34,0.08) 100%)" }} />
                </div>
                <div className="flex flex-col justify-between p-5 flex-1">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.13em] px-2.5 py-1 mb-3 rounded-md" style={{ ...V, color: "var(--category-thought-color)", background: "var(--category-thought-bg)", border: "1px solid var(--category-thought-border)" }}>
                      <Tag className="w-2.5 h-2.5" /> Thought Leadership
                    </span>
                    <p style={{ ...V, fontSize: "14px", color: "#000022", lineHeight: "1.55", marginBottom: "8px" }}>
                      Maximizing Your Coaching Program ROI: What the Data Actually Says
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4" style={{ borderTop: "1px solid rgba(88,137,212,0.1)" }}>
                    <span style={{ ...V, fontSize: "11px", color: "#506581" }}>Lisa DeFalco &nbsp;·&nbsp; Jun 4, 2026</span>
                    <span className="flex items-center gap-1.5 transition-all duration-300 group-hover:gap-2.5" style={{ ...V, fontSize: "11px", color: "#5889D4" }}>
                      Read <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ── Back to blog ── */}
      <section className="py-12" style={{ background: "#F7F8FA", borderTop: "1px solid rgba(88,137,212,0.1)" }}>
        <div className="container mx-auto px-6 flex justify-center">
          <button onClick={() => navigate("/blog")}
            className="flex items-center gap-2 transition-all duration-200 group"
            style={{ ...V, fontSize: "13px", color: "#5889D4", letterSpacing: "0.08em", background: "none", border: "none", cursor: "pointer" }}>
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            Back to all articles
          </button>
        </div>
      </section>

    </div>
  );
}
