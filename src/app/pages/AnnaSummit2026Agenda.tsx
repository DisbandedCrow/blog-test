import { useState, useEffect } from "react";
import { MapPin, Clock, Calendar, Phone, Mail } from "lucide-react";
import eventLogo from "../../imports/image-8.png";
import beethovenMapImg from "../../imports/image-21.png";

const V = { fontFamily: "Verdana, sans-serif" } as const;

const TABS = [
  { id: "agenda",     label: "Agenda" },
  { id: "sessions",   label: "Sessions" },
  { id: "dinner",     label: "Evening" },
  { id: "directions", label: "Getting There" },
  { id: "contact",    label: "Contact" },
];

const SCHEDULE = [
  { time: "10:00am", session: "Welcoming Brunch & Networking", speaker: "", hasDetail: false, isBreak: false },
  { time: "11:30am", session: "Keynote Kick-Off", speaker: "Lisa DeFalco, CEO & Founder · Anna", hasDetail: false, isBreak: false },
  { time: "11:45am", session: "CX in Today's World", speaker: "Lance Gruner, Community Member and Best-Selling Author · 10 Things They Hate About You", hasDetail: false, isBreak: false },
  { time: "12:00pm", session: "How to Build Trust by Delighting Your Customers", speaker: "Bob Valliere, COO · CSAA Insurance Group, a AAA Insurer", hasDetail: true, isBreak: false },
  { time: "12:30pm", session: "Are You Ready for the Agentic Era?", speaker: "Greg Holman, CAO · TruStage Insurance", hasDetail: true, isBreak: false },
  { time: "1:00pm",  session: "Break", speaker: "", hasDetail: false, isBreak: true },
  { time: "1:15pm",  session: "Can Your AI REALLY Be Trusted?", speaker: "Hilary Wandall, Chief Ethics & Compliance Officer · Dun & Bradstreet", hasDetail: true, isBreak: false },
  { time: "1:45pm",  session: "The Unveiling: Reality vs. Hype in Agentic AI", speaker: "John Bolze, Sr. Managing Director · Accenture  |  Rick Britt, CPO & Ryan Kaminski, Head of Product · Anna", hasDetail: true, isBreak: false },
  { time: "2:15pm",  session: "Community Award Presentation", speaker: "", hasDetail: false, isBreak: false },
  { time: "3:00pm",  session: "Innovation Hub", speaker: "", hasDetail: false, isBreak: false },
];

const SESSION_DETAILS = [
  {
    title: "How to Build Trust by Delighting Your Customers",
    speaker: "Bob Valliere",
    role: "Chief Operations Officer · CSAA Insurance Group, a AAA Insurer",
    body: `Bob Valliere, Chief Operations Officer at CSAA Insurance Group, a AAA Insurer, will share the vision behind Corporate Delight Through Trust — a framework for turning everyday service moments into lasting member loyalty.

Great customer service operates like a well-orchestrated ensemble: every interaction purposeful, every moment designed to make customers feel genuinely valued. That requires pairing empathy with urgency. Agents aren't just trained to resolve problems — they're empowered to create small moments of delight. Even average handle time is reframed: not as a pressure metric, but as a quality signal, where shorter calls reflect first-contact resolution and clear communication.

The result is a service experience that feels effortless. Trust isn't declared — it's quietly earned, one well-handled interaction at a time.`,
  },
  {
    title: "Are You Ready for the Agentic Era?",
    speaker: "Greg Holman",
    role: "Chief Administration Officer · TruStage Insurance",
    body: `Delighting customers starts with a harder question: is your organization truly ready?

Before deploying AI, leaders must ask whether their own teams trust them enough to follow. Without that foundation, AI doesn't amplify delight — it amplifies dysfunction.

Greg Holman, Chief Administration Officer at TruStage Insurance, knows this firsthand. Leading a 91-year institution — deeply trusted by customers, shareholders, and employees alike — into the most transformative technological era of our time demands more than innovation. It demands trust as a design principle.

Greg will share how TruStage built the internal trust required to architect an AI-enabled ecosystem, and why that groundwork is the non-negotiable first step before any technology deployment.`,
  },
  {
    title: "Reinventing How to Say No to Create MORE Loyalty and Not Less",
    speaker: "Angie Flury",
    role: "Chief Call Center Officer · Morgan & Morgan",
    body: `When you can't say yes, how you say no defines your brand.

Angie Flury, Chief Call Center Officer at Morgan & Morgan — the nation's largest personal injury law firm — will share how they handle these high-stakes moments with empathy, transparency, and a relentless commitment to being "for the people." In an era of AI-driven social media flurries, a poorly handled decline can become a public relations crisis. A graceful one can earn a referral.

Angie will reveal the playbook that has made Morgan & Morgan the most sought-after model in the legal industry — one so effective that firms across the country seek them out to learn it.

Every company has its share of moments when delivering negative news to their customer is necessary. The formula that Morgan & Morgan designed is simple but powerful: train front-line advocates to decline with dignity, keeping the door open and the relationship intact.

Because customers remember how they were treated far longer than whether their issue was resolved.`,
  },
  {
    title: "Can Your AI REALLY Be Trusted?",
    speaker: "Hilary Wandall",
    role: "Chief Ethics & Compliance Officer · Dun & Bradstreet",
    body: `Every organization is building an AI governance model. The critical question isn't whether to have one — it's whether yours enables innovation or quietly suffocates it.

Hilary Wandall, Chief Ethics and Compliance Officer at Dun & Bradstreet and a globally recognized voice on AI ethics, has cracked that code. She'll share how her team built a governance framework that: earns the respect of auditors, certification bodies and regulators, empowers business partners, and keeps agentic workflows trustworthy — with agility in an ever-changing landscape.

If you're navigating between AI oversight and business velocity, this is the blueprint you've been looking for.`,
  },
  {
    title: "The Unveiling: The Reality vs. The Hype in Agentic AI",
    speaker: "John Bolze, Rick Britt & Ryan Kaminski",
    role: "Sr. Managing Director · Accenture  |  CPO & Head of Product · Anna",
    body: `Want the unfiltered truth about where agentic voice is headed? No hype — just hard-won insight from someone who's seen every solution on the market and sits at the table with the world's leading Hyperscalers, AI Agentic developers and enterprise executives designing the future of CX.

John Bolze, Senior Managing Director at Accenture, joins our Chief Product Officer Rick Britt and Head of AI Ryan Kaminski as we unveil Anna's agentic bot assessment offering. John will cut through the noise and share exactly where the agentic voice and digital CX market is heading — and what that means for your organization.

Whether you're deep into your agentic journey or just beginning to evaluate options, this is the session you can't afford to miss.`,
  },
];

const BOLD_PHRASES = [
  "Bob Valliere, Chief Operations Officer at CSAA Insurance Group, a AAA Insurer",
  "Corporate Delight Through Trust",
  "Greg Holman, Chief Administration Officer at TruStage Insurance",
  "Angie Flury, Chief Call Center Officer at Morgan & Morgan",
  "Hilary Wandall, Chief Ethics and Compliance Officer at Dun & Bradstreet",
  "John Bolze, Senior Managing Director at Accenture",
];

function renderBold(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let remaining = text;
  let k = 0;
  while (remaining.length > 0) {
    let earliest = -1, phrase = "";
    for (const p of BOLD_PHRASES) {
      const idx = remaining.indexOf(p);
      if (idx !== -1 && (earliest === -1 || idx < earliest)) { earliest = idx; phrase = p; }
    }
    if (earliest === -1) { parts.push(remaining); break; }
    if (earliest > 0) parts.push(remaining.slice(0, earliest));
    parts.push(<strong key={k++} style={{ color: "rgba(255,255,255,0.9)" }}>{phrase}</strong>);
    remaining = remaining.slice(earliest + phrase.length);
  }
  return parts;
}

export function AnnaSummit2026Agenda() {
  const [activeTab, setActiveTab] = useState("agenda");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#000022" }}>

      {/* Grid overlay */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{ backgroundImage: `linear-gradient(rgba(88,137,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(88,137,212,1) 1px, transparent 1px)`, backgroundSize: "80px 80px" }} />

      {/* ── Header ── */}
      <header className="relative pt-24 sm:pt-32 pb-0 text-center px-6" style={{ borderBottom: "1px solid rgba(88,137,212,0.2)" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 80% at 50% 40%, rgba(88,137,212,0.08) 0%, transparent 70%)" }} />
        <div className="relative z-10 container mx-auto">

          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-5">
            <div className="h-px w-8 sm:w-12 bg-[#5889D4]/60 flex-shrink-0" />
            <span className="text-[#5889D4] tracking-[0.12em] sm:tracking-[0.25em] uppercase text-xs font-medium text-center whitespace-nowrap" style={{ fontFamily: "Verdana, sans-serif" }}>Exclusive Event · Summit &amp; CCW 2026</span>
            <div className="h-px w-8 sm:w-12 bg-[#5889D4]/60 flex-shrink-0" />
          </div>

          {/* Logo */}
          <img src={eventLogo} alt="Anna Summit 2026" className="mx-auto mb-5 block" style={{ maxWidth: scrolled ? "min(160px, 45vw)" : "min(520px, 90vw)", height: "auto", transition: "max-width 0.5s cubic-bezier(0.4,0,0.2,1)" }} />

          {/* Event meta */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mb-8" style={{ ...V, fontSize: "13px", color: "rgba(255,255,255,0.5)" }}>
            <span className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-[#F5D348]" /> June 23, 2026</span>
            <span className="hidden sm:block h-3 w-px bg-white/15" />
            <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#F5D348]" /> The Encore at Wynn · Las Vegas</span>
            <span className="hidden sm:block h-3 w-px bg-white/15" />
            <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-[#F5D348]" /> 10:00am – 4:00pm</span>
          </div>

          {/* Tab bar */}
          <div className="flex items-end justify-center gap-0 overflow-x-auto">
            {TABS.map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <button key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="whitespace-nowrap px-6 py-3 transition-all duration-300"
                  style={{
                    ...V,
                    fontSize: "12px",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    background: "transparent",
                    border: "none",
                    borderBottom: isActive ? "2px solid #F5D348" : "2px solid transparent",
                    color: isActive ? "#F5D348" : "rgba(255,255,255,0.5)",
                    cursor: "pointer",
                  }}
                  onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.8)"; }}
                  onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)"; }}>
                  {tab.id === "sessions" ? "Session Details" : tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ── Tab Content ── */}
      <main className="relative z-10">

        {/* AGENDA */}
        {activeTab === "agenda" && (
          <section className="py-14 px-6">
            <div className="container mx-auto max-w-3xl">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-1 h-10 rounded-full shrink-0" style={{ background: "#F5D348" }} />
                <div>
                  <p style={{ ...V, fontSize: "11px", color: "#F5D348", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "4px" }}>Start Here</p>
                  <p style={{ ...V, fontSize: "18px", color: "white" }}> <span style={{ color: "rgba(255,255,255,0.55)" }}>The Encore at Wynn Hotel · Beethoven Room</span></p>
                </div>
              </div>



              <div className="overflow-hidden rounded-md" style={{ border: "1px solid rgba(88,137,212,0.2)" }}>
                <div className="grid grid-cols-[90px_1fr] sm:grid-cols-[110px_1fr]" style={{ background: "#000022", borderBottom: "1px solid rgba(245,211,72,0.3)" }}>
                  <div className="px-4 py-3" style={{ ...V, fontSize: "11px", color: "#F5D348", letterSpacing: "0.15em", textTransform: "uppercase" }}>Time</div>
                  <div className="px-4 py-3" style={{ ...V, fontSize: "11px", color: "#F5D348", letterSpacing: "0.15em", textTransform: "uppercase" }}>Session</div>
                </div>
                {SCHEDULE.map((row, i) => (
                  <div key={i} className="grid grid-cols-[90px_1fr] sm:grid-cols-[110px_1fr]"
                    style={{ borderBottom: i < SCHEDULE.length - 1 ? "1px solid rgba(88,137,212,0.12)" : "none", background: row.isBreak ? "rgba(88,137,212,0.04)" : i % 2 === 0 ? "rgba(0,0,34,0.8)" : "rgba(0,0,34,0.5)" }}>
                    <div className="px-4 py-4 shrink-0 flex items-start" style={{ ...V, fontSize: "13px", color: "#5889D4", whiteSpace: "nowrap" }}>{row.time}</div>
                    <div className="px-4 py-4">
                      {row.isBreak ? (
                        <p style={{ ...V, fontSize: "13px", color: "rgba(255,255,255,0.35)", fontStyle: "italic" }}>{row.session}</p>
                      ) : (
                        <>
                          <p style={{ ...V, fontSize: "14px", color: "white", marginBottom: row.speaker ? "4px" : "0" }}>
                            {row.hasDetail ? (
                              <button onClick={() => setActiveTab("sessions")}
                                style={{ ...V, fontSize: "14px", color: "white", background: "none", border: "none", cursor: "pointer", padding: 0, textAlign: "left" }}
                                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#5889D4"; }}
                                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "white"; }}>
                                {row.session}
                              </button>
                            ) : row.session}
                          </p>
                          {row.speaker && <p style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.45)", lineHeight: "1.5" }}>{row.speaker.split("  |  ")[0]}</p>}
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SESSIONS */}
        {activeTab === "sessions" && (
          <section className="py-14 px-6">
            <div className="container mx-auto max-w-3xl">
              <div className="space-y-8">
                {SESSION_DETAILS.map((session, i) => (
                  <div key={i} className="p-6 sm:p-8 rounded-md" style={{ background: "rgba(88,137,212,0.05)", border: "1px solid rgba(88,137,212,0.18)" }}>
                    <div className="flex items-start gap-3 mb-5">
                      <div className="shrink-0 w-1 rounded-full self-stretch" style={{ background: "#F5D348" }} />
                      <div>
                        <h3 style={{ ...V, fontSize: "18px", color: "white", marginBottom: "6px", lineHeight: "1.4" }}>{session.title}</h3>
                        <p style={{ ...V, fontSize: "12px", color: "#5889D4", letterSpacing: "0.05em" }}>{session.speaker}</p>
                        <p style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>{session.role}</p>
                      </div>
                    </div>
                    {session.body.split("\n\n").map((para, j) => (
                      <p key={j} style={{ ...V, fontSize: "14px", color: "rgba(255,255,255,0.65)", lineHeight: "1.8", marginBottom: "12px" }}>
                        {renderBold(para)}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* EVENING */}
        {activeTab === "dinner" && (
          <section className="py-14 px-6">
            <div className="container mx-auto max-w-3xl">
              <div className="flex items-start gap-4 mb-8">
                <div className="w-1 h-10 rounded-full shrink-0" style={{ background: "#F5D348" }} />
                <div>
                  <p style={{ ...V, fontSize: "11px", color: "#F5D348", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "4px" }}>7:00pm – 10:00pm</p>
                  <p style={{ ...V, fontSize: "20px", color: "white" }}>🍸 Cocktails &amp; Dinner · <span style={{ color: "rgba(255,255,255,0.55)" }}>Capri Restaurant &amp; Bar</span></p>
                </div>
              </div>
              <p style={{ ...V, fontSize: "14px", color: "rgba(255,255,255,0.65)", lineHeight: "1.8", marginBottom: "20px" }}>
                After the day's sessions, take some time to refresh and join us for an evening of great food, drinks, and conversation in a more relaxed setting.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { time: "7:00pm – 8:00pm", label: "Cocktails & Hors d'oeuvres" },
                  { time: "8:00pm – 10:00pm", label: "Dinner" },
                ].map((item, i) => (
                  <div key={i} className="px-5 py-4 rounded-md" style={{ background: "rgba(88,137,212,0.06)", border: "1px solid rgba(88,137,212,0.18)" }}>
                    <p style={{ ...V, fontSize: "11px", color: "#5889D4", letterSpacing: "0.1em", marginBottom: "3px" }}>{item.time}</p>
                    <p style={{ ...V, fontSize: "14px", color: "white" }}>{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* GETTING THERE */}
        {activeTab === "directions" && (
          <section className="py-14 px-6">
            <div className="container mx-auto max-w-3xl">
              <div className="flex flex-col gap-6">
                {/* To Beethoven */}
                <div className="p-6 rounded-md" style={{ background: "rgba(88,137,212,0.05)", border: "1px solid rgba(88,137,212,0.18)" }}>
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-4 h-4 text-[#F5D348] shrink-0" />
                    <p style={{ ...V, fontSize: "14px", color: "white" }}>To Beethoven Room</p>
                  </div>
                  <ul className="space-y-2.5 mb-6">
                    {[
                      "Start in the Encore main lobby.",
                      "Walk past the Lobby Bar toward the convention/meeting space area.",
                      "Look for Registration #5.",
                      "Take Elevator or Stairs up to Mezzanine Floor.",
                      "Follow signage to Beethoven.",
                    ].map((step, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="shrink-0 w-5 h-5 flex items-center justify-center rounded-full text-[10px] mt-0.5" style={{ background: "rgba(88,137,212,0.25)", color: "#5889D4", ...V }}>{i + 1}</span>
                        <span style={{ ...V, fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: "1.6" }}>{step}</span>
                      </li>
                    ))}
                  </ul>
                  <div style={{ background: "white", borderRadius: "6px", padding: "8px" }}>
                    <img src={beethovenMapImg} alt="Map to Beethoven Room at Encore" style={{ display: "block", width: "100%", height: "auto", borderRadius: "4px" }} />
                  </div>
                </div>

                {/* To Capri */}
                <div className="p-6 rounded-md" style={{ background: "rgba(88,137,212,0.05)", border: "1px solid rgba(88,137,212,0.18)" }}>
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-4 h-4 text-[#F5D348] shrink-0" />
                    <p style={{ ...V, fontSize: "14px", color: "white" }}>To Capri Restaurant &amp; Bar</p>
                  </div>
                  <p style={{ ...V, fontSize: "12px", color: "#5889D4", letterSpacing: "0.08em", marginBottom: "8px", textTransform: "uppercase" }}>Bridge from Encore to Palazzo</p>
                  <ul className="space-y-2 mb-5">
                    {[
                      "From the Encore lobby, walk through the resort toward Wynn.",
                      "Follow the Esplanade shopping corridor connecting Encore and Wynn.",
                      "Continue through Wynn toward the south side, following signs for Palazzo / Venetian.",
                      "Near the Wynn Plaza retail area, find the pedestrian bridge entrance over Sands Avenue.",
                      "Cross the bridge to The Palazzo. Take the escalators or elevator down into the Palazzo.",
                    ].map((step, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="shrink-0 w-5 h-5 flex items-center justify-center rounded-full text-[10px] mt-0.5" style={{ background: "rgba(88,137,212,0.25)", color: "#5889D4", ...V }}>{i + 1}</span>
                        <span style={{ ...V, fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: "1.6" }}>{step}</span>
                      </li>
                    ))}
                  </ul>
                  <p style={{ ...V, fontSize: "12px", color: "#5889D4", letterSpacing: "0.08em", marginBottom: "8px", textTransform: "uppercase" }}>From The Palazzo / Venetian Lobby</p>
                  <ul className="space-y-2">
                    {[
                      "Enter The Palazzo Casino Floor and go straight to the guest elevators.",
                      "Take the elevator to Level 3.",
                      "Go past the entrance to Canyon Ranch Spa + Fitness.",
                      "Enter The Palazzo Pool Deck.",
                      "CAPRI Restaurant & Bar will be immediately at the entrance.",
                    ].map((step, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="shrink-0 w-5 h-5 flex items-center justify-center rounded-full text-[10px] mt-0.5" style={{ background: "rgba(245,211,72,0.2)", color: "#F5D348", ...V }}>{i + 1}</span>
                        <span style={{ ...V, fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: "1.6" }}>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CONTACT */}
        {activeTab === "contact" && (
          <section className="py-14 px-6">
            <div className="container mx-auto max-w-3xl">
              <div className="p-6 sm:p-8 rounded-md" style={{ background: "rgba(88,137,212,0.05)", border: "1px solid rgba(88,137,212,0.18)", maxWidth: "400px", margin: "0 auto" }}>
                <p style={{ ...V, fontSize: "16px", color: "white", marginBottom: "12px" }}>Lynsie Sutton</p>
                <div className="flex flex-col gap-3">
                  <a href="tel:3179318294" className="flex items-center gap-3 transition-colors duration-200"
                    style={{ ...V, fontSize: "14px", color: "rgba(255,255,255,0.55)", textDecoration: "none" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#5889D4"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.55)"; }}>
                    <Phone className="w-4 h-4 text-[#F5D348] shrink-0" />
                    317.931.8294
                  </a>
                  <a href="mailto:Lynsie.Sutton@annacx.com" className="flex items-center gap-3 transition-colors duration-200"
                    style={{ ...V, fontSize: "14px", color: "rgba(255,255,255,0.55)", textDecoration: "none" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#5889D4"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.55)"; }}>
                    <Mail className="w-4 h-4 text-[#F5D348] shrink-0" />
                    Lynsie.Sutton@annacx.com
                  </a>
                </div>
                <p style={{ ...V, fontSize: "12px", color: "rgba(255,255,255,0.3)", marginTop: "12px" }}>
                  For any questions, issues, or assistance on the day of the event.
                </p>
              </div>
            </div>
          </section>
        )}

      </main>

      {/* Footer */}
      <div className="py-8 px-6 text-center" style={{ borderTop: "1px solid rgba(88,137,212,0.12)" }}>
        <p style={{ ...V, fontSize: "11px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.12em" }}>ANNA SUMMIT 2026 · JUNE 23 · THE ENCORE AT WYNN · LAS VEGAS</p>
      </div>

    </div>
  );
}
