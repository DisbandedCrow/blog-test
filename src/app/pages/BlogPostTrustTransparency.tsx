import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Clock, Tag, Linkedin, Twitter, Facebook, Mail, Link as LinkIcon } from "lucide-react";
import { useNavigate } from "react-router";
import lisaDeFalcoImg from "../../imports/image-11.png";
import rickBrittImg from "../../imports/image-12.png";
import coachingHeroImg from "../../imports/two_people_talking_to_each_other_with_amplifiers.png";
const heroBanner = "https://images.unsplash.com/photo-1756908992154-c8a89f5e517f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGRpZ2l0YWwlMjBjaXJjdWl0JTIwYm9hcmQlMjBibHVlJTIwdGVjaG5vbG9neSUyMGRhcmslMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3NzY3MTYzNHww&ixlib=rb-4.1.0&q=80&w=1080";
const humanFocusHero = "https://images.unsplash.com/photo-1622130944926-6e57d833a9d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXR1cmUlMjBwcm9mZXNzaW9uYWwlMjBleGVjdXRpdmUlMjB0ZWFtJTIwZGlzY3Vzc2lvbiUyMG9mZmljZSUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc3NzY3MTAxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
import trustTransparencyArticle from "../../imports/Trust_and_Transparency_article.png";

const V = { fontFamily: "Verdana, sans-serif" } as const;

function SocialShare({ title, url }: { title: string; url: string }) {
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const shareUrl = encodeURIComponent(url);
  const shareTitle = encodeURIComponent(title);

  useEffect(() => {
    const handleScroll = () => {
      // Show social share buttons after scrolling past ~600px (roughly the hero section)
      setShowShare(window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyLink = () => {
    // Fallback method for copying text when Clipboard API is blocked
    const textArea = document.createElement('textarea');
    textArea.value = url;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      textArea.remove();
    } catch (err) {
      console.error('Failed to copy link:', err);
      textArea.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
      color: "#0077B5",
    },
    {
      name: "Twitter",
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`,
      color: "#1DA1F2",
    },
    {
      name: "Facebook",
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      color: "#1877F2",
    },
    {
      name: "Email",
      icon: Mail,
      url: `mailto:?subject=${shareTitle}&body=Check out this article: ${shareUrl}`,
      color: "#5889D4",
    },
  ];

  return (
    <>
      {/* Desktop sticky sidebar */}
      {showShare && (
        <div className="hidden lg:block fixed right-8 top-1/2 -translate-y-1/2 z-20">
        <div className="flex flex-col gap-3">
          <p style={{ ...V, fontSize: "10px", color: "#506581", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "4px" }}>
            Share
          </p>
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share on ${social.name}`}
              className="w-10 h-10 flex items-center justify-center transition-all duration-300"
              style={{ background: "#F7F8FA", border: "1px solid rgba(88,137,212,0.15)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = social.color;
                (e.currentTarget as HTMLElement).style.borderColor = social.color;
                const icon = e.currentTarget.querySelector('svg');
                if (icon) (icon as SVGElement).style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#F7F8FA";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.15)";
                const icon = e.currentTarget.querySelector('svg');
                if (icon) (icon as SVGElement).style.color = "#506581";
              }}
            >
              <social.icon className="w-4 h-4 transition-colors duration-300" style={{ color: "#506581" }} />
            </a>
          ))}
          <button
            onClick={handleCopyLink}
            aria-label="Copy link"
            className="relative w-10 h-10 flex items-center justify-center transition-all duration-300"
            style={{ background: copied ? "#5889D4" : "#F7F8FA", border: `1px solid ${copied ? "#5889D4" : "rgba(88,137,212,0.15)"}` }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#5889D4";
              (e.currentTarget as HTMLElement).style.borderColor = "#5889D4";
              const icon = e.currentTarget.querySelector('svg');
              if (icon) (icon as SVGElement).style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              if (!copied) {
                (e.currentTarget as HTMLElement).style.background = "#F7F8FA";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.15)";
              }
              const icon = e.currentTarget.querySelector('svg');
              if (icon) (icon as SVGElement).style.color = copied ? "#fff" : "#506581";
            }}
          >
            <LinkIcon className="w-4 h-4 transition-colors duration-300" style={{ color: copied ? "#fff" : "#506581" }} />
            {copied && (
              <span
                className="absolute right-full mr-2.5 whitespace-nowrap px-2.5 py-1 pointer-events-none"
                style={{
                  ...V,
                  fontSize: "11px",
                  color: "#fff",
                  background: "#000022",
                  border: "1px solid rgba(88,137,212,0.3)",
                  letterSpacing: "0.04em",
                  boxShadow: "0 2px 8px rgba(0,0,34,0.18)",
                }}
              >
                Link copied!
              </span>
            )}
          </button>
        </div>
      </div>
      )}

      {/* Mobile/Tablet horizontal share bar */}
      <div className="lg:hidden flex items-center justify-center gap-3 py-6 border-t border-b" style={{ borderColor: "rgba(88,137,212,0.12)" }}>
        <p style={{ ...V, fontSize: "11px", color: "#506581", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Share:
        </p>
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${social.name}`}
            className="w-9 h-9 flex items-center justify-center transition-all duration-300"
            style={{ background: "#F7F8FA", border: "1px solid rgba(88,137,212,0.15)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = social.color;
              (e.currentTarget as HTMLElement).style.borderColor = social.color;
              const icon = e.currentTarget.querySelector('svg');
              if (icon) (icon as SVGElement).style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#F7F8FA";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.15)";
              const icon = e.currentTarget.querySelector('svg');
              if (icon) (icon as SVGElement).style.color = "#506581";
            }}
          >
            <social.icon className="w-3.5 h-3.5 transition-colors duration-300" style={{ color: "#506581" }} />
          </a>
        ))}
        <button
          onClick={handleCopyLink}
          aria-label="Copy link"
          className="relative w-9 h-9 flex items-center justify-center transition-all duration-300"
          style={{ background: copied ? "#5889D4" : "#F7F8FA", border: `1px solid ${copied ? "#5889D4" : "rgba(88,137,212,0.15)"}` }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = "#5889D4";
            (e.currentTarget as HTMLElement).style.borderColor = "#5889D4";
            const icon = e.currentTarget.querySelector('svg');
            if (icon) (icon as SVGElement).style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            if (!copied) {
              (e.currentTarget as HTMLElement).style.background = "#F7F8FA";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.15)";
            }
            const icon = e.currentTarget.querySelector('svg');
            if (icon) (icon as SVGElement).style.color = copied ? "#fff" : "#506581";
          }}
        >
          <LinkIcon className="w-3.5 h-3.5 transition-colors duration-300" style={{ color: copied ? "#fff" : "#506581" }} />
          {copied && (
            <span
              className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 pointer-events-none"
              style={{
                ...V,
                fontSize: "11px",
                color: "#fff",
                background: "#000022",
                border: "1px solid rgba(88,137,212,0.3)",
                letterSpacing: "0.04em",
                boxShadow: "0 2px 8px rgba(0,0,34,0.18)",
              }}
            >
              Link copied!
            </span>
          )}
        </button>
      </div>
    </>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="mt-12 mb-5"
      style={{ ...V, fontSize: "26px", color: "#5889D4", letterSpacing: "0.01em" }}
    >
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="mt-7 mb-3"
      style={{ ...V, fontSize: "20px", color: "#000022", letterSpacing: "0.02em" }}
    >
      {children}
    </h3>
  );
}

function Body({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`mb-5 leading-relaxed ${className}`}
      style={{ ...V, fontSize: "16px", color: "#202328" }}
    >
      {children}
    </p>
  );
}

export function BlogPostTrustTransparency() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">

      {/* ���─ Hero ── */}
      <section className="relative bg-[#000022] pt-20 overflow-hidden">
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(88,137,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(88,137,212,1) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 70% at 60% 50%, rgba(88,137,212,0.12) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 container mx-auto px-6">
          {/* Back link */}
          <button
            onClick={() => navigate("/blog")}
            className="flex items-center gap-2 mt-6 mb-10 transition-all duration-200 group"
            style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.45)", letterSpacing: "0.1em", background: "none", border: "none", cursor: "pointer" }}
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            Back to Blog
          </button>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] px-3 py-1 rounded-md"
              style={{
                ...V,
                color: "#5889D4",
                background: "rgba(88,137,212,0.12)",
                border: "1px solid rgba(88,137,212,0.35)",
              }}
            >
              <Tag className="w-2.5 h-2.5" />
              AI in Contact Centers
            </span>
            <span
              className="inline-flex items-center gap-1.5"
              style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.4)" }}
            >
              <Clock className="w-3 h-3" />
              7 min read
            </span>
            <span style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>
              April 22, 2026
            </span>
          </div>

          {/* Title */}
          <h1
            className="text-white leading-tight mb-6"
            style={{ ...V, fontSize: "clamp(26px, 4vw, 44px)", maxWidth: "820px" }}
          >
            Trust &amp; Transparency in Agentic AI for Contact Centers
          </h1>

          {/* Author */}
          <div className="flex items-center gap-3 pb-12">
            <div
              className="w-10 h-10 rounded-full overflow-hidden shrink-0"
              style={{ border: "2px solid rgba(88,137,212,0.5)" }}
            >
              <img
                src={lisaDeFalcoImg}
                alt="Lisa DeFalco"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <p style={{ ...V, fontSize: "13px", color: "rgba(255,255,255,0.85)" }}>Lisa DeFalco</p>
              <p style={{ ...V, fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>CEO &amp; Founder, Anna LLC</p>
            </div>
          </div>
        </div>

        {/* Hero image */}
        <div className="relative w-full overflow-hidden" style={{ height: "clamp(240px, 40vw, 480px)" }}>
          <img
            src={heroBanner}
            alt="Trust and Transparency in Agentic AI — Anna"
            className="w-full h-full object-cover"
            style={{ objectPosition: "center center" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, rgba(0,0,34,0.35) 0%, transparent 40%, rgba(0,0,34,0.2) 100%)" }}
          />
        </div>
      </section>

      {/* ── Article body ── */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-[720px] mx-auto">

            {/* Social Share */}
            <SocialShare
              title="Trust & Transparency in Agentic AI for Contact Centers"
              url={typeof window !== 'undefined' ? window.location.href : 'https://anna.ai/blog/trust-transparency-agentic-ai'}
            />

            {/* Opening hook */}
            <p
              className="mb-8 leading-relaxed"
              style={{ ...V, fontSize: "18px", color: "#000022", fontStyle: "italic", borderLeft: "3px solid #F5D348", paddingLeft: "20px" }}
            >
              Here's the uncomfortable truth: Your Agentic AI bots are making mistakes. Just like your human agents. And that's exactly why we need to talk.
            </p>

            <Body>
              Agentic AI has arrived in contact centers with unprecedented power — autonomously analyzing millions of interactions, reasoning about customer intent, planning response strategies, and acting independently to drive outcomes. These systems are learning Human Focus Behaviors: acknowledgment, empathy, active listening, customer-centricity. They're getting remarkably good at it. But here's what keeps practitioners up at night: when Agentic AI makes mistakes, they look disturbingly similar to human mistakes.
            </Body>

            <SectionHeading>The Parallel That Changes Everything</SectionHeading>

            <Body>
              A human agent fails to acknowledge a customer's frustration — the interaction derails. An Agentic bot misses the same emotional cue — same result. A human agent interrupts during fact-finding — customer satisfaction drops. An Agentic bot generates a response before the customer finishes explaining — identical outcome.
            </Body>

            <div className="flex flex-col md:flex-row gap-6 items-start mb-5">
              <div className="flex-1">
                <Body className="mb-0">
                  The behavioral patterns are measurable, comparable, and often indistinguishable. Both humans and bots can demonstrate poor active listening. Both can fail at maintaining customer-centricity under pressure. Both can miss critical compliance requirements. The difference? We've spent 30 years developing <a href="/blog/transforming-contact-center-performance" style={{ ...V, color: "#5889D4", textDecoration: "underline" }}>frameworks</a> to measure, coach, and improve human behaviors. We're just beginning to apply that same rigor to Agentic AI.
                </Body>
              </div>
              <div className="md:w-5/12 shrink-0">
                <img
                  src={trustTransparencyArticle}
                  alt="Trust and Transparency in Agentic AI visualization"
                  className="w-full h-auto"
                  style={{ display: "block" }}
                />
              </div>
            </div>

            <SectionHeading>Measuring What Matters: The Behavioral Science of AI Accountability</SectionHeading>

            <Body>
              This requires diving deep into the methodology that makes AI trustworthy — the same behavioral science that's driven contact center excellence for three decades, now applied to autonomous systems:
            </Body>

            <SubHeading>Behavioral Measurement at Scale</SubHeading>
            <Body>
              How do you score an Agentic bot's "empathy" or "active listening" the same way you score a human agent? We need frameworks that make AI behavior measurable, comparable, and improvable across millions of interactions.
            </Body>

            <SubHeading>The Three-Level Agentic Approach</SubHeading>
            <Body>
              Just as we analyze human performance at the call level (individual coaching), population level (team patterns), and benchmark level (enterprise comparison), we must apply the same multi-level analysis to Agentic AI. When a bot fails, is it an individual interaction issue, a systemic training gap, or an industry-wide AI limitation?
            </Body>

            <SubHeading>Human-AI Performance Parity</SubHeading>
            <Body>
              When your Agentic bot achieves 89% resolution rates while your human agents average 85%, what does that tell you? When the bot's "acknowledgment" scores are lower than humans but its "fact-finding" scores are higher, how do you coach the AI? Real data from organizations analyzing both human and AI performance through identical behavioral frameworks reveals the answer.
            </Body>

            <SubHeading>The Mistake Taxonomy</SubHeading>
            <Body>
              Not all errors are equal. A compliance violation by a bot has different implications than a compliance violation by a human — or does it? Behavioral science helps us categorize, prioritize, and remediate AI mistakes using the same frameworks we've used for human quality assurance.
            </Body>

            <SubHeading>Transparency Through Behavioral Explainability</SubHeading>
            <Body>
              Regulators don't want to hear "the neural network decided." They want to know: Did the AI demonstrate appropriate acknowledgment? Did it maintain customer-centricity? Did it follow compliant fact-finding protocols? Behavioral frameworks provide the explainability that makes AI decisions defensible.
            </Body>

            {/* CTA Callout */}
            <div
              className="my-10 p-8 text-center"
              style={{
                background: "linear-gradient(135deg, rgba(88,137,212,0.08) 0%, rgba(245,211,72,0.08) 100%)",
                border: "2px solid rgba(88,137,212,0.2)",
              }}
            >
              <p style={{ ...V, fontSize: "18px", color: "#000022", marginBottom: "12px", fontWeight: "bold" }}>
                Ready to Transform Your Contact Center with Trustworthy AI?
              </p>
              <p style={{ ...V, fontSize: "14px", color: "#506581", marginBottom: "20px", lineHeight: "1.7" }}>
                See how Anna's behavioral science approach delivers measurable, accountable Agentic AI at enterprise scale.
              </p>
              <a
                href="/"
                className="inline-block px-8 py-3.5 transition-all duration-300"
                style={{
                  ...V,
                  fontSize: "12px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  background: "#5889D4",
                  color: "#fff",
                  textDecoration: "none",
                }}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                  setTimeout(() => {
                    const contactForm = document.getElementById('contact-form');
                    if (contactForm) {
                      contactForm.scrollIntoView({ block: 'start' });
                    }
                  }, 100);
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "#4779C4"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "#5889D4"; }}
              >
                Schedule a Demo
              </a>
            </div>

            <SectionHeading>Real Talk from the Trenches</SectionHeading>

            <Body>
              Companies deploying Agentic AI alongside human agents in production environments — analyzing 100% of interactions from both, measuring identical Human Focus Behaviors — are discovering that the line between human and AI performance is blurrier than anyone expected. The hard questions they're wrestling with:
            </Body>

            <Body>
              How do you explain to a regulator that your Agentic bot failed a compliance check the same way 15% of your human agents do — and why that's actually a sign of sophisticated AI, not a failure?
            </Body>

            <Body>
              What happens when your AI demonstrates better empathy scores than your human agents? How do you use that data to improve human coaching without demoralizing your team?
            </Body>

            <Body>
              When an Agentic bot makes a mistake that costs your company money or damages customer trust, who's accountable? The AI vendor? Your data science team? The contact center leader who deployed it? These accountability frameworks make AI governance real.
            </Body>

            <Body>
              How do you build continuous improvement loops for AI using the same behavioral coaching methodologies that work for humans — and what happens when the AI learns faster than your human agents?
            </Body>

            <SectionHeading>The Stakes Have Never Been Higher</SectionHeading>

            <Body>
              Agentic AI is reasoning about your customers' most sensitive moments — healthcare decisions, financial stress, service failures, compliance-critical interactions. These systems are acting autonomously at speeds and scales beyond human oversight. The question isn't whether they'll make mistakes — they will. The question is whether we have the frameworks, transparency, and accountability to measure those mistakes, learn from them, and continuously improve.
            </Body>

            {/* Pull quote */}
            <div
              className="mx-[-24px] sm:mx-0"
              style={{
                marginTop: "40px",
                marginBottom: "40px",
                padding: "32px",
                background: "#000022",
                borderLeft: "4px solid #F5D348",
              }}
            >
              <p
                style={{ ...V, fontSize: "18px", color: "#FFFFFF", marginBottom: "12px" }}
              >
                Because trust isn't built on perfection.
              </p>
              <p
                style={{ ...V, fontSize: "14px", color: "rgba(255,255,255,0.65)", lineHeight: "1.75" }}
              >
                It's built on measurable behaviors, transparent decision-making, and the humility to admit when both humans and machines get it wrong — and the science to make both better.
              </p>
            </div>

            <Body>
              This isn't a vendor pitch. This is a practitioner's guide to building Agentic AI systems that are as accountable, measurable, and improvable as the human agents they work alongside. Expect data, frameworks, real mistakes, hard lessons, and the behavioral science that makes AI trustworthy.
            </Body>

            {/* Closing statement */}
            <div
              className="mt-10 pt-10"
              style={{ borderTop: "1px solid rgba(88,137,212,0.15)" }}
            >
              <p
                style={{ ...V, fontSize: "16px", color: "#000022", lineHeight: "1.8" }}
              >
                The future of contact centers is human-AI collaboration. The foundation of that future is behavioral science that measures both with equal rigor.
              </p>
            </div>

            {/* CCW CTA banner */}
            <div
              className="mt-10 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              style={{
                background: "linear-gradient(135deg, rgba(88,137,212,0.08) 0%, rgba(189,221,141,0.08) 100%)",
                border: "1px solid rgba(88,137,212,0.2)",
              }}
            >
              <div>
                <p style={{ ...V, fontSize: "12px", color: "#5889D4", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "6px" }}>
                  Upcoming Event
                </p>
                <p style={{ ...V, fontSize: "16px", color: "#000022" }}>
                  Join Lisa and the Anna Team at <strong>Customer Contact Week</strong>
                </p>
                <p style={{ ...V, fontSize: "13px", color: "#506581", marginTop: "4px" }}>
                  June 23 &amp; 24 &nbsp;·&nbsp; Caesars Forum &nbsp;·&nbsp; Las Vegas, NV
                </p>
              </div>
              <a
                href="/AnnaSummit2026"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 transition-all duration-300"
                style={{
                  ...V,
                  fontSize: "12px",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  background: "#5889D4",
                  color: "#fff",
                  textDecoration: "none",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "#4779C4"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "#5889D4"; }}
              >
                Learn More <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related Articles ── */}
      <section className="py-16 sm:py-20" style={{ background: "#F7F8FA", borderTop: "1px solid rgba(88,137,212,0.1)" }}>
        <div className="container mx-auto px-6">
          <div className="max-w-[720px] mx-auto">
            <div className="flex items-center gap-4 mb-10">
              <p style={{ ...V, fontSize: "11px", color: "#506581", letterSpacing: "0.18em", textTransform: "uppercase" }}>
                Related Reading
              </p>
              <div className="flex-1 h-px" style={{ background: "rgba(88,137,212,0.15)" }} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Human Focus article */}
              <article
                className="group cursor-pointer flex flex-col gap-0 overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: "#fff", border: "1px solid rgba(88,137,212,0.12)", boxShadow: "0 2px 12px rgba(0,0,34,0.05)" }}
                onClick={() => { window.scrollTo(0, 0); navigate("/blog/transforming-contact-center-performance"); }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(88,137,212,0.14)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.28)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,34,0.05)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.12)";
                }}
              >
                <div className="relative overflow-hidden w-full" style={{ height: "160px" }}>
                  <img src={humanFocusHero} alt="Transforming Contact Center Performance" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 70%, rgba(0,0,34,0.08) 100%)" }} />
                </div>
                <div className="flex flex-col justify-between p-5 flex-1">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.13em] px-2.5 py-1 mb-3 rounded-md" style={{ ...V, color: "var(--category-ops-color)", background: "var(--category-ops-bg)", border: "1px solid var(--category-ops-border)" }}>
                      <Tag className="w-2.5 h-2.5" /> Operations &amp; Performance
                    </span>
                    <p style={{ ...V, fontSize: "14px", color: "#000022", lineHeight: "1.55", marginBottom: "8px" }}>
                      Transforming Contact Center Performance Through Human Focus Behaviors and Agentic AI
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4" style={{ borderTop: "1px solid rgba(88,137,212,0.1)" }}>
                    <span style={{ ...V, fontSize: "11px", color: "#506581" }}>Rick Britt &nbsp;·&nbsp; Apr 29, 2026</span>
                    <span className="flex items-center gap-1.5 transition-all duration-300 group-hover:gap-2.5" style={{ ...V, fontSize: "11px", color: "#5889D4" }}>
                      Read <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </article>

              {/* Coaching ROI article */}
              <article
                className="group cursor-pointer flex flex-col gap-0 overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: "#fff", border: "1px solid rgba(88,137,212,0.12)", boxShadow: "0 2px 12px rgba(0,0,34,0.05)" }}
                onClick={() => { window.scrollTo(0, 0); navigate("/blog/maximizing-coaching-program-roi"); }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(88,137,212,0.14)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.28)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,34,0.05)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.12)";
                }}
              >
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
      <section
        className="py-12"
        style={{ background: "#F7F8FA", borderTop: "1px solid rgba(88,137,212,0.1)" }}
      >
        <div className="container mx-auto px-6 flex justify-center">
          <button
            onClick={() => navigate("/blog")}
            className="flex items-center gap-2 transition-all duration-200 group"
            style={{ ...V, fontSize: "13px", color: "#5889D4", letterSpacing: "0.08em", background: "none", border: "none", cursor: "pointer" }}
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            Back to all articles
          </button>
        </div>
      </section>

    </div>
  );
}