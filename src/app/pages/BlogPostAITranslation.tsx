import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Clock, Tag, Linkedin, Twitter, Facebook, Mail, Link as LinkIcon } from "lucide-react";
import { useNavigate } from "react-router";
import coachingHeroImg from "../../imports/two_people_talking_to_each_other_with_amplifiers.png";
import mikeHullImg from "../../imports/Mike_Hull_Headshot_2026.jpg";
import trustTransparencyImg from "../../imports/image-16.png";
const HERO_IMAGE = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";
const TRUST_TRANSPARENCY_IMG = "https://images.unsplash.com/photo-1756908992154-c8a89f5e517f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGRpZ2l0YWwlMjBjaXJjdWl0JTIwYm9hcmQlMjJibHVlJTIwdGVjaG5vbG9neSUyMGRhcmslMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3NzY3MTYzNHww&ixlib=rb-4.1.0&q=80&w=1080";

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

function Body({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 leading-relaxed" style={{ ...V, fontSize: "16px", color: "#202328" }}>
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

function Callout({ icon, title, children }: { icon?: string; title: string; children: React.ReactNode }) {
  return (
    <div className="my-8 p-6 rounded-md" style={{ background: "rgba(88,137,212,0.06)", border: "1px solid rgba(88,137,212,0.25)" }}>
      <p style={{ ...V, fontSize: "13px", color: "#5889D4", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>
        {icon && <span style={{ marginRight: "8px" }}>{icon}</span>}{title}
      </p>
      <div style={{ ...V, fontSize: "15px", color: "#202328", lineHeight: "1.75" }}>{children}</div>
    </div>
  );
}

function QuoteBlock({ children, attribution }: { children: React.ReactNode; attribution?: string }) {
  return (
    <div className="mx-[-24px] sm:mx-0 my-10" style={{ padding: "32px", background: "#000022", borderLeft: "4px solid #F5D348" }}>
      <p style={{ ...V, fontSize: "18px", color: "#FFFFFF", lineHeight: "1.6", fontStyle: "italic", marginBottom: attribution ? "12px" : "0" }}>
        {children}
      </p>
      {attribution && (
        <p style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.45)", letterSpacing: "0.06em" }}>{attribution}</p>
      )}
    </div>
  );
}

export function BlogPostAITranslation() {
  const navigate = useNavigate();
  const postUrl = typeof window !== "undefined" ? window.location.href : "https://meetanna.com/blog/ai-voice-translation-medicaid-contact-centers";
  const postTitle = "Can AI Voice Translation Work in Medicaid Contact Centers?";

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
              <Tag className="w-2.5 h-2.5" /> AI in Contact Centers
            </span>
            <span className="inline-flex items-center gap-1.5" style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>
              <Clock className="w-3 h-3" /> 8 min read
            </span>
            <span style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>June 22, 2026</span>
          </div>

          <h1 className="text-white leading-tight mb-4" style={{ ...V, fontSize: "clamp(26px, 4vw, 44px)", maxWidth: "820px" }}>
            Can AI Voice Translation Work in Medicaid Contact Centers?
          </h1>
          <p className="mb-10" style={{ ...V, fontSize: "18px", color: "rgba(255,255,255,0.55)", maxWidth: "680px", lineHeight: "1.6" }}>
            Why a neutral intelligence layer is the right option to evaluate AI solutions.
          </p>

          <div className="flex items-center gap-3 pb-12">
            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0" style={{ border: "2px solid rgba(88,137,212,0.5)" }}>
              <img src={mikeHullImg} alt="Mike Hull" className="w-full h-full object-cover" style={{ objectPosition: "center 18%" }} />
            </div>
            <div>
              <p style={{ ...V, fontSize: "13px", color: "rgba(255,255,255,0.85)" }}>Mike Hull</p>
              <p style={{ ...V, fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>Client Analytics and Strategy, Anna LLC</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Full-width hero image ── */}
      <div className="relative w-screen overflow-hidden" style={{ height: "clamp(240px, 40vw, 480px)", marginLeft: "calc(-50vw + 50%)" }}>
        <img src={HERO_IMAGE} alt="AI voice translation in healthcare contact centers" className="w-full h-full object-cover" style={{ objectPosition: "center center" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,34,0.35) 0%, transparent 40%, rgba(0,0,34,0.2) 100%)" }} />
      </div>

      {/* ── Article body ── */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-[720px] mx-auto">

            <SocialShare title={postTitle} url={postUrl} />

            {/* Opening */}
            <Body>
              When a Healthcare Client began exploring AI-powered voice-to-voice translation to serve their Spanish-speaking Medicaid members, they needed more than just a pilot — they needed a way to objectively evaluate the technology. That's where Anna came in.
            </Body>
            <Body>
              In a recent proof-of-concept with the CRISP AI translation tool tested alongside the Healthcare Client's Florida team, Anna was deployed to analyze seven test calls where bilingual agents role-played member interactions using the AI translator. The results revealed both the promise and the pitfalls of real-time AI translation in healthcare — and demonstrated a powerful new use case for interaction analytics.
            </Body>

            {/* The Problem Statement */}
            <SectionHeading>The Problem Statement</SectionHeading>
            <Body>
              The Healthcare Client's team conducted scripted test calls using CRISP, an AI voice-to-voice translation tool designed to replace or supplement traditional interpreter services. These calls were then compared against the broader population of standard Spanish-language Medicaid calls already flowing through Anna's analytics platform.
            </Body>

            <Callout icon="🎯" title="Evaluation Goal">
              Determine whether AI translation could maintain quality while reducing handle time — and whether Anna could reliably evaluate multilingual AI-assisted interactions at scale.
            </Callout>

            {/* The Good News */}
            <SectionHeading>The Good News: Faster Calls, Comparable Quality</SectionHeading>
            <div className="my-6 grid grid-cols-1 sm:grid-cols-3 gap-0 overflow-hidden rounded-md"
              style={{ border: "1px solid rgba(88,137,212,0.2)" }}>
              {[
                { stat: "~2 min", label: "Shorter Handle Time" },
                { stat: "7 Calls", label: "Analyzed by Anna" },
                { stat: "≈ Equal", label: "Defect & Delight Rates" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center justify-center py-10 px-6 text-center"
                  style={{
                    background: i === 1 ? "#000022" : "rgba(0,0,34,0.04)",
                    borderRight: i < 2 ? "1px solid rgba(88,137,212,0.2)" : "none",
                    borderBottom: "none",
                  }}>
                  <p style={{ ...V, fontSize: "clamp(28px, 4vw, 40px)", color: i === 1 ? "#F5D348" : "#5889D4", fontWeight: "bold", letterSpacing: "-0.01em", marginBottom: "8px" }}>
                    {item.stat}
                  </p>
                  <p style={{ ...V, fontSize: "13px", color: i === 1 ? "rgba(255,255,255,0.65)" : "#506581", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <Body>
              The headline finding was encouraging. AI-translated calls were approximately two minutes shorter than standard Spanish Medicaid calls — a "pretty substantial" improvement from a handle time perspective. When compared directly against traditional interpreter services, the time savings were even more pronounced.
            </Body>
            <Body>
              Defect rates for key behaviors like building rapport, confirming customer satisfaction, and active listening were comparable between the AI-translated calls and the standard population. Delight and resolution rates also came through similarly, suggesting the core member experience remained intact.
            </Body>

            <ImagePlaceholder label="Figure 1 — Defect rate comparison" />

            <QuoteBlock attribution="— Anna Analytics Team, The Healthcare Client POC Review">
              "AI-translated calls were approximately two minutes shorter — a pretty substantial improvement from a handle time perspective."
            </QuoteBlock>

            <p className="mb-3" style={{ ...V, fontSize: "15px", color: "#000022" }}>Where AI Translation Delivered:</p>
            <ul className="mb-6 space-y-3">
              {[
                "Accurate bilingual verification and information delivery for core member interactions",
                "Effective handling of complex policy queries and specialist searches",
                "Seamless promotion of digital self-service resources in both languages",
                "Handle time reduction without sacrificing member satisfaction scores",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: "#5889D4", marginTop: "9px" }} />
                  <span style={{ ...V, fontSize: "15px", color: "#506581", lineHeight: "1.7" }}>{item}</span>
                </li>
              ))}
            </ul>

            {/* The Challenges */}
            <SectionHeading>The Challenges: Where AI Translation Still Struggles</SectionHeading>
            <Body>
              Anna identified several critical translation errors that would directly impact member experience in a live environment. These errors fell into four distinct categories — each presenting unique risks for a healthcare contact center.
            </Body>

            <ImagePlaceholder label="Error category table" />
            <ImagePlaceholder label="Figure 2 — Error type distribution" />

            <Callout icon="⚠️" title='Real Example: The "Senor Gato" Problem'>
              In one striking case, the AI attempted to translate the proper name "Joseph Delgado" into a Spanish equivalent — rendering it as "Senor Gato." This type of error in a live healthcare environment could undermine member trust and create compliance risks.
            </Callout>

            {/* The Breakthrough */}
            <SectionHeading>The Breakthrough: Anna as a Neutral Intelligence Layer</SectionHeading>
            <Body>
              Perhaps the most significant outcome wasn't about CRISP at all — it was about Anna's capabilities. The testing process surfaced an entirely new and powerful use case for interaction analytics platforms.
            </Body>
            <Body>
              Anna successfully identified the presence of AI translation on calls without being explicitly told it was there. The platform correctly isolated and evaluated Spanish-language content despite multiple simultaneous voice streams — the English agent voice, the Spanish AI translation, and the Spanish-speaking member all on the same call.
            </Body>

            <QuoteBlock attribution="— POC Findings Summary">
              Anna identified all the same issues that human testers flagged in real time — establishing it as a scalable, objective evaluation tool for any AI translation vendor.
            </QuoteBlock>

            <p className="mb-3" style={{ ...V, fontSize: "15px", color: "#000022" }}>Anna's AI Translation Evaluation Capabilities:</p>
            <ImagePlaceholder label="Capabilities overview" />

            <Callout icon="💡" title="Key Insight">
              Most impressively, Anna identified all the same issues that human testers flagged in real time during testing sessions — at a fraction of the cost and with the ability to scale to 100% of calls rather than a sample.
            </Callout>

            {/* What This Means for the Industry */}
            <SectionHeading>What This Means for the Industry</SectionHeading>
            <Body>
              As contact centers increasingly explore AI translation to serve multilingual populations, the need for rigorous, automated quality evaluation becomes critical. Human QA reviewers can only sample a fraction of calls, and multilingual evaluation requires specialized skills that are difficult to scale.
            </Body>

            <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Challenge */}
              <div className="p-6 rounded-md" style={{ background: "#F7F8FA", border: "1px solid rgba(88,137,212,0.15)" }}>
                <p style={{ ...V, fontSize: "12px", color: "#506581", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "12px" }}>The Challenge for Human QA</p>
                <ul className="space-y-3">
                  {[
                    "Can only review a fraction of calls",
                    "Requires rare bilingual QA skills",
                    "Cannot compare vendors objectively",
                    "No before/after trend data at scale",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: "#506581", marginTop: "8px" }} />
                      <span style={{ ...V, fontSize: "14px", color: "#506581", lineHeight: "1.6" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Solution */}
              <div className="p-6 rounded-md" style={{ background: "rgba(88,137,212,0.05)", border: "1px solid rgba(88,137,212,0.25)" }}>
                <p style={{ ...V, fontSize: "12px", color: "#5889D4", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "12px" }}>Anna's Solution</p>
                <ul className="space-y-3">
                  {[
                    "Evaluates 100% of calls automatically",
                    "Language-agnostic analytics engine",
                    "Objective vendor benchmarking built-in",
                    "Before/after performance tracking at scale",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: "#5889D4", marginTop: "8px" }} />
                      <span style={{ ...V, fontSize: "14px", color: "#202328", lineHeight: "1.6" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Looking Ahead */}
            <SectionHeading>Looking Ahead</SectionHeading>
            <Body>
              The Healthcare Client team is now processing a second batch of test calls made after CRISP applied fixes to known issues, which will allow a direct before-and-after comparison. Anna will continue to serve as the evaluation backbone as the Healthcare Client explores additional AI translation vendors and refines their approach.
            </Body>

            {/* The Bottom Line */}
            <SectionHeading>The Bottom Line for AI Translation in Contact Centers</SectionHeading>
            <Body>
              The technology shows real promise for reducing handle time without sacrificing quality — but it's not ready for unsupervised deployment. Critical errors in numeric data, proper names, and brand terminology require ongoing monitoring. And the best way to monitor at scale? Let your interaction analytics platform do what it does best — listen, evaluate, and surface the insights that matter.
            </Body>

            <QuoteBlock attribution="— Anna">
              The best way to monitor AI translation at scale? Let your interaction analytics platform do what it does best — listen, evaluate, and surface the insights that matter.
            </QuoteBlock>

            {/* CTA */}
            <div className="mt-10 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-md"
              style={{ background: "linear-gradient(135deg, rgba(88,137,212,0.08) 0%, rgba(189,221,141,0.08) 100%)", border: "1px solid rgba(88,137,212,0.2)" }}>
              <div>
                <p style={{ ...V, fontSize: "12px", color: "#5889D4", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "6px" }}>
                  Ready to Evaluate AI in Your Contact Center?
                </p>
                <p style={{ ...V, fontSize: "15px", color: "#000022", marginBottom: "4px" }}>
                  Anna is an interaction analytics platform that helps organizations understand and improve the human elements of customer interactions.
                </p>
                <p style={{ ...V, fontSize: "13px", color: "#506581", marginTop: "4px" }}>
                  To learn more about how Anna can support your multilingual quality assurance initiatives, contact us today.
                </p>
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

              {/* Why AI */}
              <article className="group cursor-pointer flex flex-col gap-0 overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: "#fff", border: "1px solid rgba(88,137,212,0.12)", boxShadow: "0 2px 12px rgba(0,0,34,0.05)" }}
                onClick={() => { window.scrollTo(0, 0); navigate("/blog/why-your-favorite-ai-cant-do-what-anna-does"); }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(88,137,212,0.14)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.28)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,34,0.05)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.12)"; }}>
                <div className="relative overflow-hidden w-full" style={{ height: "160px" }}>
                  <img src={trustTransparencyImg} alt="Why Your Favorite AI Can't Do What Anna Does" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 70%, rgba(0,0,34,0.08) 100%)" }} />
                </div>
                <div className="flex flex-col justify-between p-5 flex-1">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.13em] px-2.5 py-1 mb-3 rounded-md" style={{ ...V, color: "var(--category-ai-color)", background: "var(--category-ai-bg)", border: "1px solid var(--category-ai-border)" }}>
                      <Tag className="w-2.5 h-2.5" /> AI in Contact Centers
                    </span>
                    <p style={{ ...V, fontSize: "14px", color: "#000022", lineHeight: "1.55", marginBottom: "8px" }}>
                      Why Your Favorite AI Can't Do What Anna Does
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4" style={{ borderTop: "1px solid rgba(88,137,212,0.1)" }}>
                    <span style={{ ...V, fontSize: "11px", color: "#506581" }}>Ryan Kaminski &nbsp;·&nbsp; Jun 15, 2026</span>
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
