import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Clock, Tag, Linkedin, Twitter, Facebook, Mail, Link as LinkIcon } from "lucide-react";
import { useNavigate } from "react-router";
import rickBrittImg from "../../imports/image-12.png";
import lisaDeFalcoImg from "../../imports/image-11.png";
import coachingHeroImg from "../../imports/two_people_talking_to_each_other_with_amplifiers.png";
const trustTransparencyBanner = "https://images.unsplash.com/photo-1756908992154-c8a89f5e517f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGRpZ2l0YWwlMjBjaXJjdWl0JTIwYm9hcmQlMjBibHVlJTIwdGVjaG5vbG9neSUyMGRhcmslMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3NzY3MTYzNHww&ixlib=rb-4.1.0&q=80&w=1080";
import keyPrinciplesImg from "../../imports/Key_Principles-1.png";
import reactFrameworkImg from "../../imports/REACT_Framework_Components.png";
import threeLevelImg from "../../imports/The_Three_Level_Agentic_Approach-3.png";
import agenticMethodologyImg from "../../imports/The_Agentic_AI_Methodology_Autonomously-1.png";
import nlpCoreImg from "../../imports/Natural_Language_Processing_at_the_Core-1.png";

const HERO_IMAGE = "https://images.unsplash.com/photo-1622130944926-6e57d833a9d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXR1cmUlMjBwcm9mZXNzaW9uYWwlMjBleGVjdXRpdmUlMjB0ZWFtJTIwZGlzY3Vzc2lvbiUyMG9mZmljZSUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc3NzY3MTAxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const V = { fontFamily: "Verdana, sans-serif" } as const;

function SocialShare({ title, url }: { title: string; url: string }) {
  const [showShare, setShowShare] = useState(false);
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
            className="w-10 h-10 flex items-center justify-center transition-all duration-300"
            style={{ background: "#F7F8FA", border: "1px solid rgba(88,137,212,0.15)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#5889D4";
              (e.currentTarget as HTMLElement).style.borderColor = "#5889D4";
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
            <LinkIcon className="w-4 h-4 transition-colors duration-300" style={{ color: "#506581" }} />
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
          className="w-9 h-9 flex items-center justify-center transition-all duration-300"
          style={{ background: "#F7F8FA", border: "1px solid rgba(88,137,212,0.15)" }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = "#5889D4";
            (e.currentTarget as HTMLElement).style.borderColor = "#5889D4";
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
          <LinkIcon className="w-3.5 h-3.5 transition-colors duration-300" style={{ color: "#506581" }} />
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

function ThreeColumnCard({
  color,
  title,
  children,
}: {
  color: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="flex flex-col p-6"
      style={{
        boxShadow: `inset 0 3px 0 0 ${color}, 0 0 0 1px ${color}40`,
        background: `${color}0a`,
      }}
    >
      <p style={{ ...V, fontSize: "13px", color, letterSpacing: "0.06em", marginBottom: "10px" }}>
        {title}
      </p>
      <p style={{ ...V, fontSize: "13px", color: "#506581", lineHeight: "1.7" }}>{children}</p>
    </div>
  );
}

function LevelCard({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="flex gap-5 p-6 mb-4"
      style={{ background: "#F7F8FA", border: "1px solid rgba(88,137,212,0.12)" }}
    >
      <div
        className="shrink-0 w-9 h-9 flex items-center justify-center"
        style={{ background: "#5889D4", color: "#fff", ...V, fontSize: "14px" }}
      >
        {number}
      </div>
      <div>
        <p
          className="mb-2"
          style={{ ...V, fontSize: "14px", color: "#000022" }}
        >
          {title}
        </p>
        <p style={{ ...V, fontSize: "13px", color: "#506581", lineHeight: "1.7" }}>{children}</p>
      </div>
    </div>
  );
}

export function BlogPostHumanFocus() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className="relative bg-[#000022] pt-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(88,137,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(88,137,212,1) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 70% at 60% 50%, rgba(189,221,141,0.08) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 container mx-auto px-6">
          <button
            onClick={() => navigate("/blog")}
            className="flex items-center gap-2 mt-6 mb-10 transition-all duration-200 group"
            style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.45)", letterSpacing: "0.1em", background: "none", border: "none", cursor: "pointer" }}
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            Back to Blog
          </button>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] px-3 py-1 rounded-md"
              style={{ ...V, color: "#F5D348", background: "rgba(245,211,72,0.12)", border: "1px solid rgba(245,211,72,0.35)" }}
            >
              <Tag className="w-2.5 h-2.5" />
              Operations &amp; Performance
            </span>
            
            <span className="inline-flex items-center gap-1.5" style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>
              <Clock className="w-3 h-3" />
              9 min read
            </span>
            <span style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>April 29, 2026</span>
          </div>

          <h1
            className="text-white leading-tight mb-6"
            style={{ ...V, fontSize: "clamp(26px, 4vw, 44px)", maxWidth: "820px" }}
          >
            Transforming Contact Center Performance Through Human Focus Behaviors and Agentic AI
          </h1>

          <div className="flex items-center gap-3 pb-12">
            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0" style={{ border: "2px solid rgba(88,137,212,0.5)" }}>
              <img src={rickBrittImg} alt="Rick Britt" className="w-full h-full object-cover object-top" />
            </div>
            <div>
              <p style={{ ...V, fontSize: "13px", color: "rgba(255,255,255,0.85)" }}>Rick Britt</p>
              <p style={{ ...V, fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>CPO, Anna LLC</p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width hero image */}
      <div className="relative w-screen overflow-hidden" style={{ height: "clamp(240px, 40vw, 480px)", marginLeft: "calc(-50vw + 50%)" }}>
        <img
          src={HERO_IMAGE}
          alt="Contact center performance and AI analytics"
          className="w-full h-full object-cover"
          style={{ objectPosition: "center center" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(0,0,34,0.35) 0%, transparent 40%, rgba(0,0,34,0.2) 100%)" }}
        />
      </div>

      {/* ── Article body ── */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-[720px] mx-auto">

            {/* Social Share */}
            <SocialShare
              title="Transforming Contact Center Performance Through Human Focus Behaviors and Agentic AI"
              url={typeof window !== 'undefined' ? window.location.href : 'https://anna.ai/blog/transforming-contact-center-performance'}
            />

            {/* Executive Summary */}
            <div
              className="mb-10 p-7"
              style={{
                background: "linear-gradient(135deg, rgba(88,137,212,0.06) 0%, rgba(189,221,141,0.06) 100%)",
                borderTop: "1px solid rgba(88,137,212,0.2)",
                borderRight: "1px solid rgba(88,137,212,0.2)",
                borderBottom: "1px solid rgba(88,137,212,0.2)",
                borderLeft: "4px solid #5889D4",
              }}
            >
              <p style={{ ...V, fontSize: "13px", color: "#5889D4", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "10px" }}>
                Executive Summary
              </p>
              <p style={{ ...V, fontSize: "16px", color: "#000022", lineHeight: "1.8" }}>
                In today's competitive landscape, contact centers face mounting pressure to deliver exceptional customer experiences while maintaining operational efficiency. This white paper introduces a proven, data-driven framework for contact center excellence built on three decades of research into Human Focus Behaviors, enhanced by cutting-edge Agentic AI technology.
              </p>
              <p style={{ ...V, fontSize: "16px", color: "#000022", lineHeight: "1.8", marginTop: "12px", marginBottom: 0 }}>
                By combining behavioral science with advanced natural language processing and multi-level performance analysis, organizations can systematically improve agent performance, enhance customer satisfaction, and drive measurable business outcomes.
              </p>
            </div>

            <SectionHeading>The Human Focus Behaviors Foundation</SectionHeading>
            <Body>
              Human Focus Behaviors represent more than soft skills — they constitute a scientifically validated framework developed and refined over 30 years of contact center research. At its core, Human Focus Behaviors involve understanding what matters to customers and demonstrating genuine engagement through specific, observable actions.
            </Body>

            <img
              src={keyPrinciplesImg}
              alt="Key Principles diagram showing three pillars of Human Focus Behaviors: Acknowledgement (agents demonstrate engagement by validating customer concerns), Customer-Centricity (focusing on what matters to the customer, not scripted responses), and Engagement (maintaining conversational flow that adapts to customer needs)"
              style={{ display: "block", width: "100%", height: "auto", marginBottom: "12px" }}
            />

            <Body className="-mt-1.5">
              This framework has been extensively tested and proven to drive positive customer outcomes across diverse industries and interaction types. Today, this proven methodology is amplified through Agentic AI technology that can analyze, learn, and provide real-time insights at unprecedented scale.
            </Body>

            <SectionHeading>Agentic AI: The Intelligence Layer</SectionHeading>
            <Body>
              Our platform leverages Agentic AI — autonomous artificial intelligence systems that can reason, plan, and act to achieve specific goals. Unlike traditional AI that simply responds to inputs, Agentic AI employs a sophisticated REACT (Reasoning and Acting) architecture that enables three distinct layers of intelligence:
            </Body>

            <img
              src={reactFrameworkImg}
              alt="REACT Framework Components diagram. Three sequential layers: Reasoning Layer (green), Action Layer (yellow), and Continuous Learning (blue)."
              style={{ display: "block", width: "100%", height: "auto", marginBottom: "32px" }}
            />

            <Body>
              This Agentic AI architecture enables our platform to function as an intelligent partner in quality assurance, continuously monitoring interactions, learning from outcomes, and providing actionable intelligence without human intervention for routine analysis.
            </Body>

            <SectionHeading>The Three-Level Agentic Approach</SectionHeading>
            <Body>
              Our methodology employs a comprehensive three-tier Agentic AI framework for performance optimization, enabling organizations to identify improvement opportunities at multiple scales through autonomous, intelligent analysis:
            </Body>

            <img
              src={threeLevelImg}
              alt="The Three-Level Agentic Approach diagram"
              style={{ display: "block", width: "100%", height: "auto", marginBottom: "32px" }}
            />

            <SubHeading>Level 1: Call-Level Agentic Analysis</SubHeading>
            <Body>
              Agentic AI examines individual interactions in real-time, applying natural language processing to identify specific Human Focus Behaviors that drive successful outcomes. The system autonomously detects behavioral patterns, emotional cues, and conversation dynamics, then reasons about which coaching interventions would be most effective. By analyzing what works in single conversations, the AI identifies precise coaching opportunities and flags them for manager review or automated agent feedback.
            </Body>

            <SubHeading>Level 2: Population-Level Agentic Analysis</SubHeading>
            <Body>
              At the population level, Agentic AI aggregates performance data across agent groups, autonomously uncovering patterns and trends invisible at the individual call level. The system reasons about systemic issues versus individual performance gaps, identifies training needs across teams, and predicts which interventions will yield the highest impact. This intelligent analysis enables targeted team development and reveals opportunities for process optimization without manual data analysis.
            </Body>

            <SubHeading>Level 3: Benchmark-Level Agentic Analysis</SubHeading>
            <Body>
              Enterprise-wide Agentic AI provides strategic intelligence by autonomously comparing performance against industry standards and internal benchmarks. The system reasons about competitive positioning, identifies emerging best practices, and recommends data-informed improvement targets. This autonomous strategic analysis enables leadership to make confident decisions about resource allocation and performance goals.
            </Body>

            {/* CTA Callout */}
            <div
              className="my-10 p-8 text-center"
              style={{
                background: "linear-gradient(135deg, rgba(88,137,212,0.08) 0%, rgba(189,221,141,0.08) 100%)",
                border: "2px solid rgba(88,137,212,0.2)",
              }}
            >
              <p style={{ ...V, fontSize: "18px", color: "#000022", marginBottom: "12px", fontWeight: "bold" }}>
                Ready to See the Three-Level Agentic Approach in Action?
              </p>
              <p style={{ ...V, fontSize: "14px", color: "#506581", marginBottom: "20px", lineHeight: "1.7" }}>
                Discover how Human Focus Behaviors and Agentic AI can drive measurable outcomes in your contact center.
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
                Schedule a Conversation
              </a>
            </div>

            <SectionHeading>From Manual QA to Autonomous Intelligence</SectionHeading>
            <Body>
              Traditional manual quality assurance, while valuable, struggles to scale effectively in modern contact center environments. Our Agentic AI approach maintains the depth and insight of expert human QA while enabling enterprise-scale deployment through autonomous behavioral analysis.
            </Body>

            <img
              src={agenticMethodologyImg}
              alt="The Agentic AI Methodology diagram showing autonomous quality assurance workflow"
              style={{ display: "block", width: "100%", height: "auto", marginBottom: "32px" }}
            />

            <Body>
              This scalable Agentic AI approach has been successfully demonstrated at industry conferences, validated by contact center leaders who recognize its practical value in augmenting human expertise with machine intelligence — without replacing the human judgment that customers rely on.
            </Body>

            <SectionHeading>Natural Language Processing at the Core</SectionHeading>
            <Body>
              Our Agentic AI platform employs advanced natural language processing (NLP) to understand the nuances of human conversation. The system analyzes:
            </Body>

            <img
              src={nlpCoreImg}
              alt="Natural Language Processing at the Core diagram showing four key analysis areas: Semantic Meaning, Sentiment & Emotion, Conversational Flow, and Behavioral Markers"
              style={{ display: "block", width: "100%", height: "auto", marginBottom: "16px" }}
            />

            <Body>
              This NLP foundation enables the Agentic AI to reason about conversation quality with human-like comprehension while processing thousands of interactions simultaneously.
            </Body>

            <SectionHeading>Business Value and Measurable Outcomes</SectionHeading>
            <Body>
              Organizations implementing this Agentic AI framework achieve tangible improvements across multiple dimensions:
            </Body>

            <SubHeading>Enhanced Call Outcomes</SubHeading>
            <Body>
              Agentic AI identifies and reinforces Human Focus Behaviors that fundamentally change interaction dynamics, leading to improved resolution rates and higher customer satisfaction scores. The system autonomously detects when agents demonstrate genuine engagement and correlates these behaviors with positive customer responses, creating a continuous improvement cycle.
            </Body>

            <SubHeading>Optimized Efficiency</SubHeading>
            <Body>
              The Agentic AI framework autonomously identifies specific opportunities to improve call efficiency without sacrificing quality. By reasoning about which behaviors drive faster resolution, the system helps organizations balance speed with customer experience excellence through intelligent, data-driven recommendations.
            </Body>

            <SubHeading>Data-Driven Performance Management</SubHeading>
            <Body>
              Agentic AI replaces subjective feedback with autonomous, evidence-based coaching insights. Agents receive specific guidance on behavioral improvements generated by AI analysis, while managers gain visibility into skill gaps and development priorities across their teams without manual review of every interaction.
            </Body>

            <SubHeading>Scalable Quality Management</SubHeading>
            <Body>
              Multi-level Agentic AI analysis enables systematic quality assurance at enterprise scale with minimal human intervention. Organizations can maintain consistent standards across large agent populations while the AI autonomously identifies both individual and systemic improvement opportunities.
            </Body>

            <SubHeading>Predictive Intelligence</SubHeading>
            <Body>
              Beyond analyzing past performance, Agentic AI reasons about future outcomes — predicting which agents need intervention, which behaviors will drive the best results, and where process changes will have maximum impact.
            </Body>

            <SectionHeading>Strategic Applications</SectionHeading>

            <SubHeading>Agent Development</SubHeading>
            <Body>
              Agentic AI autonomously targets skill-building initiatives based on specific behavioral gaps identified through call-level analysis, ensuring training investments deliver maximum impact with personalized learning paths.
            </Body>

            <SubHeading>Performance Benchmarking</SubHeading>
            <Body>
              The system autonomously tracks relative performance across the organization and against industry standards, enabling strategic resource allocation and realistic goal-setting informed by AI reasoning.
            </Body>

            <SubHeading>Process Optimization</SubHeading>
            <Body>
              Agentic AI distinguishes between individual performance challenges and systemic issues requiring process or technology changes, reasoning about root causes and recommending targeted interventions.
            </Body>

            <SubHeading>Customer Experience Enhancement</SubHeading>
            <Body>
              The AI focuses improvement efforts on behaviors that demonstrably matter to customers, continuously learning what drives satisfaction and loyalty rather than relying on arbitrary metrics or assumptions.
            </Body>

            <SubHeading>Real-Time Coaching</SubHeading>
            <Body>
              Agentic AI can provide real-time guidance to agents during live interactions, suggesting responses or flagging opportunities to demonstrate Human Focus Behaviors in the moment.
            </Body>

            <SectionHeading>Conclusion</SectionHeading>
            <Body>
              Contact center excellence requires more than technology — it demands a systematic, evidence-based approach to understanding and improving human interactions, amplified by intelligent automation. By combining proven Human Focus Behaviors with Agentic AI and the Three Level Agentic Approach, organizations can transform their contact centers from cost centers into strategic assets that drive customer loyalty and competitive advantage.
            </Body>

            <Body>
              The framework's 30-year behavioral science foundation, combined with cutting-edge Agentic AI and natural language processing, offers contact center leaders a practical path to measurable improvement at scale. Organizations that embrace this methodology gain autonomous intelligence that coaches effectively, optimizes efficiently, and delivers the exceptional customer experiences that drive business success — all while learning and improving continuously.
            </Body>

            <Body>
              In 2026 and beyond, the competitive advantage belongs to organizations that successfully blend human expertise with Agentic AI capabilities — creating contact centers that are both more efficient and more human-focused than ever before.
            </Body>

            {/* About the Framework — accessible olive-green left-rule */}
            <div className="mt-10 flex gap-4 items-stretch">
              <div className="shrink-0 w-[3px]" style={{ background: "#7a9e2e" }} />
              <div className="py-1">
                <p style={{ ...V, fontSize: "11px", color: "#7a9e2e", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "8px" }}>
                  About the Framework
                </p>
                <p style={{ ...V, fontSize: "14px", color: "#506581", lineHeight: "1.8", margin: 0 }}>
                  This methodology combines three decades of contact center behavioral research with state-of-the-art Agentic AI technology, featuring REACT architecture and advanced natural language processing for autonomous, intelligent performance optimization.
                </p>
              </div>
            </div>

            {/* Closing divider */}
            <div className="mt-10 pt-10" style={{ borderTop: "1px solid rgba(88,137,212,0.15)" }}>
              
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
                  Join Rick and the Anna Team at <strong>Customer Contact Week</strong>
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
              {/* Trust & Transparency article */}
              <article
                className="group cursor-pointer flex flex-col gap-0 overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: "#fff", border: "1px solid rgba(88,137,212,0.12)", boxShadow: "0 2px 12px rgba(0,0,34,0.05)" }}
                onClick={() => { navigate("/blog/trust-transparency-agentic-ai"); window.scrollTo(0, 0); }}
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
                  <img src={trustTransparencyBanner} alt="Trust and Transparency in Agentic AI" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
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
                    <span className="flex items-center gap-1.5 transition-all duration-300 group-hover:gap-2.5" style={{ ...V, fontSize: "11px", color: "#5889D4", letterSpacing: "0.08em" }}>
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