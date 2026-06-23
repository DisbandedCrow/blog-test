import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Clock, Tag, Linkedin, Twitter, Facebook, Mail, Link as LinkIcon } from "lucide-react";
import { useNavigate } from "react-router";
import lisaDeFalcoImg from "../../imports/image-11.png";
import fiveActionsImg from "../../imports/image-17.png";
import sessionsTableImg from "../../imports/image-16.png";
import tacticTableImg from "../../imports/Screenshot_2026-06-04_at_11.21.23_AM.png";
import evaluationsTableImg from "../../imports/Screenshot_2026-06-04_at_11.22.25_AM.png";
import savingsIconImg from "../../imports/image-18.png";
import ahtIconImg from "../../imports/Image_Grab__10_.png";
import coachingHeroImg from "../../imports/two_people_talking_to_each_other_with_amplifiers.png";
import businessCollaborationImg from "../../imports/business_collaboration.png";

const HERO_IMAGE = coachingHeroImg;
const BOTTOM_LINE_IMAGE = businessCollaborationImg;
const TRUST_TRANSPARENCY_IMG = "https://images.unsplash.com/photo-1756908992154-c8a89f5e517f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGRpZ2l0YWwlMjBjaXJjdWl0JTIwYm9hcmQlMjBibHVlJTIwdGVjaG5vbG9neSUyMGRhcmslMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3NzY3MTYzNHww&ixlib=rb-4.1.0&q=80&w=1080";
const HUMAN_FOCUS_IMG = "https://images.unsplash.com/photo-1622130944926-6e57d833a9d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXR1cmUlMjBwcm9mZXNzaW9uYWwlMjBleGVjdXRpdmUlMjB0ZWFtJTIwZGlzY3Vzc2lvbiUyMG9mZmljZSUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc3NzY3MTAxNHww&ixlib=rb-4.1.0&q=80&w=1080";

const V = { fontFamily: "Verdana, sans-serif" } as const;

function SocialShare({ title, url }: { title: string; url: string }) {
  const [showShare, setShowShare] = useState(false);
  const shareUrl = encodeURIComponent(url);
  const shareTitle = encodeURIComponent(title);

  useEffect(() => {
    const handleScroll = () => {
      setShowShare(window.scrollY > 600);
    };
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
    try {
      document.execCommand("copy");
      textArea.remove();
    } catch (err) {
      console.error("Failed to copy link:", err);
      textArea.remove();
    }
  };

  const socialLinks = [
    { name: "LinkedIn", icon: Linkedin, url: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, color: "#0077B5" },
    { name: "Twitter", icon: Twitter, url: `https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`, color: "#1DA1F2" },
    { name: "Facebook", icon: Facebook, url: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, color: "#1877F2" },
    { name: "Email", icon: Mail, url: `mailto:?subject=${shareTitle}&body=Check out this article: ${shareUrl}`, color: "#5889D4" },
  ];

  return (
    <>
      {showShare && (
        <div className="hidden lg:block fixed right-8 top-1/2 -translate-y-1/2 z-20">
          <div className="flex flex-col gap-3">
            <p style={{ ...V, fontSize: "10px", color: "#506581", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "4px" }}>Share</p>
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
                  const icon = e.currentTarget.querySelector("svg");
                  if (icon) (icon as SVGElement).style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#F7F8FA";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.15)";
                  const icon = e.currentTarget.querySelector("svg");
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
                const icon = e.currentTarget.querySelector("svg");
                if (icon) (icon as SVGElement).style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#F7F8FA";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.15)";
                const icon = e.currentTarget.querySelector("svg");
                if (icon) (icon as SVGElement).style.color = "#506581";
              }}
            >
              <LinkIcon className="w-4 h-4 transition-colors duration-300" style={{ color: "#506581" }} />
            </button>
          </div>
        </div>
      )}

      <div className="lg:hidden flex items-center justify-center gap-3 py-6 border-t border-b" style={{ borderColor: "rgba(88,137,212,0.12)" }}>
        <p style={{ ...V, fontSize: "11px", color: "#506581", letterSpacing: "0.1em", textTransform: "uppercase" }}>Share:</p>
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
              const icon = e.currentTarget.querySelector("svg");
              if (icon) (icon as SVGElement).style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#F7F8FA";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.15)";
              const icon = e.currentTarget.querySelector("svg");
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
            const icon = e.currentTarget.querySelector("svg");
            if (icon) (icon as SVGElement).style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "#F7F8FA";
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.15)";
            const icon = e.currentTarget.querySelector("svg");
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
    <h2 className="mt-12 mb-5" style={{ ...V, fontSize: "26px", color: "#5889D4", letterSpacing: "0.01em" }}>
      {children}
    </h2>
  );
}

function Body({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mb-5 leading-relaxed ${className}`} style={{ ...V, fontSize: "16px", color: "#202328" }}>
      {children}
    </p>
  );
}

export function BlogPostCoachingROI() {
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
          style={{ background: "radial-gradient(ellipse 60% 70% at 60% 50%, rgba(245,211,72,0.06) 0%, transparent 70%)" }}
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
              Thought Leadership
            </span>
            <span className="inline-flex items-center gap-1.5" style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>
              <Clock className="w-3 h-3" />
              8 min read
            </span>
            <span style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>June 4, 2026</span>
          </div>

          <h1
            className="text-white leading-tight mb-6"
            style={{ ...V, fontSize: "clamp(26px, 4vw, 44px)", maxWidth: "820px" }}
          >
            Maximizing Your Coaching Program ROI: What the Data Actually Says
          </h1>

          <div className="flex items-center gap-3 pb-12">
            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0" style={{ border: "2px solid rgba(88,137,212,0.5)" }}>
              <img src={lisaDeFalcoImg} alt="Lisa DeFalco" className="w-full h-full object-cover object-top" />
            </div>
            <div>
              <p style={{ ...V, fontSize: "13px", color: "rgba(255,255,255,0.85)" }}>Lisa DeFalco</p>
              <p style={{ ...V, fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>CEO &amp; Founder, Anna LLC</p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width hero image */}
      <div className="relative w-screen overflow-hidden" style={{ height: "clamp(240px, 40vw, 480px)", marginLeft: "calc(-50vw + 50%)" }}>
        <img
          src={HERO_IMAGE}
          alt="Business professionals in a coaching and performance discussion"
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

            <SocialShare
              title="Maximizing Your Coaching Program ROI: What the Data Actually Says"
              url={typeof window !== "undefined" ? window.location.href : "https://meetanna.com/blog/maximizing-coaching-program-roi"}
            />

            {/* Opening callout */}
            <div
              className="mb-10 p-7"
              style={{
                background: "linear-gradient(135deg, rgba(88,137,212,0.06) 0%, rgba(245,211,72,0.06) 100%)",
                borderTop: "1px solid rgba(88,137,212,0.2)",
                borderRight: "1px solid rgba(88,137,212,0.2)",
                borderBottom: "1px solid rgba(88,137,212,0.2)",
                borderLeft: "4px solid #F5D348",
              }}
            >
              <p style={{ ...V, fontSize: "18px", color: "#000022", lineHeight: "1.8", fontStyle: "italic" }}>
                "Your coaching program is either driving measurable improvement — or it's just a calendar event. Here's how to know the difference."
              </p>
            </div>

            <SectionHeading>The Coaching Gap Nobody Talks About</SectionHeading>
            <Body>
              Most contact centers coach. Few coach <em>well</em>. The difference isn't effort — it's structure, timing, and data.
            </Body>
            <Body>
              After analyzing over 300,000 agents on the Anna platform, we uncovered patterns that separate high-performing coaching programs from the ones that just check a box. The findings aren't theoretical. They're backed by millions of scored interactions and real behavioral change data.
            </Body>
            <Body>
              If you're investing in coaching and not seeing consistent, measurable improvement in defect rates, handle time, or customer satisfaction — the problem isn't your people. It's your approach.
            </Body>

            <SectionHeading>Finding 1: Frequency Creates Momentum</SectionHeading>
            <Body>
              Agents receiving structured coaching through Anna showed a 1.5% month-over-month defect rate improvement. Agents in programs without structured coaching? Their performance actually <em>degraded</em> over the same period.
            </Body>
            <Body>
              The difference is consistency. When coaching happens regularly — not reactively — agents build behavioral momentum. They internalize changes instead of forgetting them between sessions.
            </Body>
            <Body>
              In a single month, over 3,000 agents were coached using Anna's platform, averaging more than two developmental conversations per month. Compare that to the industry norm of once per month (or less), and the performance gap starts to make sense.
            </Body>

            <SectionHeading>Finding 2: When You Coach Matters as Much as How Often</SectionHeading>
            <Body>
              Here's a pattern we see everywhere: coaching activity spikes at the beginning and end of the month. Weeks two and three? Practically silent.
            </Body>
            <Body>
              End-of-month coaching is driven by deadline pressure, not developmental intent. It compresses feedback cycles, gives agents no time to practice new behaviors before measurement, and turns coaching into a compliance exercise.
            </Body>
            <Body>
              <strong>The fix is simple:</strong> shift your highest coaching volume to weeks two and three. Give agents time to absorb, practice, and demonstrate change before the month closes.
            </Body>

            <SectionHeading>Finding 3: Four Sessions Per Month Is the Sweet Spot</SectionHeading>
            <Body>
              Not all coaching frequency is created equal. Our data reveals a clear optimal cadence:
            </Body>

            <img
              src={sessionsTableImg}
              alt="Table showing coaching sessions per month vs average defect rate change: 0 sessions shows regression, 1-2 shows moderate improvement, 3 shows strong improvement, 4 shows peak improvement of -8.2%, 5-7 shows diminishing returns"
              style={{ display: "block", width: "100%", height: "auto", marginBottom: "24px" }}
            />

            <Body>
              Four sessions per month delivers an 8.2% defect rate improvement — the highest observed outcome across our entire dataset. Push beyond five sessions and performance actually regresses. More isn't always better. Precision is.
            </Body>

            <SectionHeading>Finding 4: Match the Tactic to the Behavior</SectionHeading>
            <Body>
              One-size-fits-all coaching doesn't work. Different behaviors respond to different techniques, and the variance is dramatic:
            </Body>

            <img
              src={tacticTableImg}
              alt="Table showing coaching tactics vs behaviors: Self-Discovery delivers -18% defect rate in Call Control and -10% in Conveys Empathy; Positive Reinforcement is strongest for Takes Ownership at -4%; Behavior Education outperforms for Empathy at -5%"
              style={{ display: "block", width: "100%", height: "auto", marginBottom: "24px" }}
            />

            <Body>
              Self-Discovery — where the agent identifies their own gaps through guided questioning — delivers an 18% defect rate reduction in Call Control. That's six times more effective than Role Play for the same behavior.
            </Body>
            <Body>
              Meanwhile, Positive Reinforcement is the strongest tactic for Take Ownership, and Behavior Education outperforms everything else for Empathy.
            </Body>
            <Body>
              The takeaway: your coaches need a playbook that matches tactics to target behaviors. Guessing costs you outcomes.
            </Body>

            {/* Mid-article CTA */}
            <div
              className="my-10 p-8 text-center"
              style={{
                background: "linear-gradient(135deg, rgba(88,137,212,0.08) 0%, rgba(245,211,72,0.08) 100%)",
                border: "2px solid rgba(88,137,212,0.2)",
              }}
            >
              <p style={{ ...V, fontSize: "18px", color: "#000022", marginBottom: "12px", fontWeight: "bold" }}>
                Want to Build a Data-Driven Coaching Playbook?
              </p>
              <p style={{ ...V, fontSize: "14px", color: "#506581", marginBottom: "20px", lineHeight: "1.7" }}>
                See how Anna's platform identifies the right tactics for the right behaviors — automatically.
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
                  navigate("/");
                  setTimeout(() => {
                    const contactForm = document.getElementById("contact-form");
                    if (contactForm) contactForm.scrollIntoView({ block: "start" });
                  }, 100);
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#4779C4"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#5889D4"; }}
              >
                Schedule a Conversation
              </a>
            </div>

            <SectionHeading>Finding 5: Use Multiple Call Examples (But Not Too Many)</SectionHeading>
            <Body>
              Here's a stat that should concern every coaching leader: <strong>38.9% of all coaching sessions are conducted without reviewing a single scored evaluation.</strong>
            </Body>
            <Body>
              Those sessions produce only 0.14% monthly improvement. Compare that to sessions where two evaluations are reviewed — which deliver 1.01% improvement. That's a 7x difference.
            </Body>

            <img
              src={evaluationsTableImg}
              alt="Table showing evaluations reviewed vs monthly improvement: 0 evaluations = 0.14%, 1 = 0.49%, 2 = 1.01% (peak), 3 = 0.85%"
              style={{ display: "block", width: "100%", height: "auto", marginBottom: "24px" }}
            />

            <Body>
              The data is clear: coaching without evidence is just a conversation. Coaching with two to three real examples becomes a behavioral intervention.
            </Body>

            <SectionHeading>Finding 6: Continuity Across Supervisors Accelerates Change</SectionHeading>
            <Body>
              Agents don't develop in a vacuum, and they shouldn't lose progress when supervisors change. When coaching history is retained and visible across supervisors, quality teams, and training staff, behavioral change accelerates.
            </Body>
            <Body>
              One documented case showed an agent receiving 24 coaching sessions over three months from two supervisors plus quality and training support — all working from the same developmental thread. The result was consistent messaging, clear accountability, and measurable improvement that wouldn't have been possible in siloed coaching environments.
            </Body>

            <SectionHeading>The Business Case: Real Results at Scale</SectionHeading>
            <Body>
              Organizations applying these principles have achieved outcomes that speak for themselves:
            </Body>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-8">
              {/* Stat 1 */}
              <div
                className="flex flex-col items-center text-center p-8"
                style={{ background: "rgba(88,137,212,0.05)", border: "1px solid rgba(88,137,212,0.15)" }}
              >
                <img
                  src={ahtIconImg}
                  alt="2% reduction icon"
                  style={{ width: "100px", height: "auto", marginBottom: "16px" }}
                />
                <p style={{ ...V, fontSize: "16px", color: "#000022", marginBottom: "8px" }}>
                  <strong>2-minute reduction in Average Handle Time</strong>
                </p>
                <p style={{ ...V, fontSize: "13px", color: "#506581", lineHeight: "1.7" }}>
                  Translating to nearly $2M in annual savings with approximately 100 agents coached monthly over nine months
                </p>
              </div>
              {/* Stat 2 */}
              <div
                className="flex flex-col items-center text-center p-8"
                style={{ background: "rgba(245,211,72,0.05)", border: "1px solid rgba(245,211,72,0.25)" }}
              >
                <img
                  src={savingsIconImg}
                  alt="Rising savings icon"
                  style={{ width: "100px", height: "auto", marginBottom: "16px" }}
                />
                <p style={{ ...V, fontSize: "16px", color: "#000022", marginBottom: "8px" }}>
                  <strong>$10.2M in estimated savings</strong>
                </p>
                <p style={{ ...V, fontSize: "13px", color: "#506581", lineHeight: "1.7" }}>
                  Achieved by coaching 1,000+ agents monthly, closing performance gaps between onshore and offshore teams, and reaching full CSAT parity across global operations
                </p>
              </div>
            </div>

            <Body>
              These aren't pilot results. They're sustained, scaled outcomes driven by structured coaching methodology.
            </Body>

            <SectionHeading>Five Actions You Can Take Today</SectionHeading>

            <img
              src={fiveActionsImg}
              alt="Five actions roadmap: Target 4 coaching sessions per month per agent; Match tactics to behaviors (Self-Discovery for Call Control, Positive Reinforcement for Ownership, Behavior Education for Empathy); Shift coaching volume to weeks 2 and 3; Always review 2-3 scored interactions; Maintain coaching continuity"
              style={{ display: "block", width: "100%", height: "auto", marginBottom: "24px" }}
            />


            <SectionHeading>The Bottom Line</SectionHeading>

            <div className="flex flex-col sm:flex-row gap-8 mb-6">
              <div className="flex-1">
                <Body>
                  Coaching isn't broken. But unstructured, reactive, one-size-fits-all coaching is leaving massive value on the table.
                </Body>
                <Body>
                  The organizations seeing real ROI from their coaching programs aren't doing more — they're doing it smarter. Right frequency. Right timing. Right tactics. Right evidence.
                </Body>
              </div>
              <div className="shrink-0 sm:w-52 overflow-hidden rounded-md" style={{ border: "1px solid rgba(88,137,212,0.1)" }}>
                <img
                  src={BOTTOM_LINE_IMAGE}
                  alt="Business professionals discussing strategic coaching outcomes"
                  className="w-full h-full object-cover"
                  style={{ minHeight: "160px" }}
                />
              </div>
            </div>

            <Body>
              Anna was built to make that precision possible at scale. If you're ready to stop guessing and start measuring what actually moves the needle, it might be time we talked.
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
                Want to see how structured coaching drives measurable outcomes in your operation?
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
                Let's connect
              </a>
            </div>

            <div className="mt-10 pt-10" style={{ borderTop: "1px solid rgba(88,137,212,0.15)" }} />

            {/* Event Banner */}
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
                style={{ ...V, fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", background: "#5889D4", color: "#fff", textDecoration: "none" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#4779C4"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#5889D4"; }}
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
              {/* Related 1: Trust & Transparency */}
              <article
                className="group cursor-pointer flex flex-col gap-0 overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: "#fff", border: "1px solid rgba(88,137,212,0.12)", boxShadow: "0 2px 12px rgba(0,0,34,0.05)" }}
                onClick={() => { window.scrollTo(0, 0); navigate("/blog/trust-transparency-agentic-ai"); }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(88,137,212,0.14)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.28)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,34,0.05)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.12)";
                }}
              >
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

              {/* Related 2: Human Focus */}
              <article
                className="group cursor-pointer flex flex-col gap-0 overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: "#fff", border: "1px solid rgba(88,137,212,0.12)", boxShadow: "0 2px 12px rgba(0,0,34,0.05)" }}
                onClick={() => { window.scrollTo(0, 0); navigate("/blog/transforming-contact-center-performance"); }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(88,137,212,0.14)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.28)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,34,0.05)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.12)";
                }}
              >
                <div className="relative overflow-hidden w-full" style={{ height: "160px" }}>
                  <img src={HUMAN_FOCUS_IMG} alt="Transforming Contact Center Performance" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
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
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
