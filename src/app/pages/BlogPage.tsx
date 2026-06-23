import { useState } from "react";
import { ArrowRight, Clock, Tag, Search, X } from "lucide-react";
import { useNavigate } from "react-router";
import trustTransparencyBanner from "../../imports/image-15.png";
import coachingHeroImg from "../../imports/two_people_talking_to_each_other_with_amplifiers.png";
import whyAiHeroImg from "../../imports/top_image.jpg";

const CATEGORIES = ["All", "AI in Contact Centers", "Operations & Performance", "Coaching & QA", "Leadership Insights", "Industry Trends", "Thought Leadership"];

const TRUST_TRANSPARENCY_IMG = "https://images.unsplash.com/photo-1756908992154-c8a89f5e517f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGRpZ2l0YWwlMjBjaXJjdWl0JTIwYm9hcmQlMjBibHVlJTIwdGVjaG5vbG9neSUyMGRhcmslMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3NzY3MTYzNHww&ixlib=rb-4.1.0&q=80&w=1080";

const FEATURED = {
  id: 0,
  category: "AI in Contact Centers",
  title: "Trust & Transparency in Agentic AI for Contact Centers",
  excerpt:
    "Your Agentic AI bots are making mistakes — just like your human agents. Here's why the behavioral science that's driven contact center excellence for three decades must now be applied to autonomous AI systems, and what that looks like in practice.",
  author: "Lisa DeFalco, CEO & Founder",
  date: "April 22, 2026",
  readTime: "7 min read",
  image: TRUST_TRANSPARENCY_IMG,
  href: "/blog/trust-transparency-agentic-ai",
};

const POSTS = [
  {
    id: 4,
    category: "AI in Contact Centers",
    title: "Can AI Voice Translation Work in Medicaid Contact Centers?",
    excerpt:
      "When a Healthcare Client began exploring AI-powered voice-to-voice translation to serve their Spanish-speaking Medicaid members, they needed more than just a pilot — they needed a way to objectively evaluate the technology. That's where Anna came in.",
    author: "Mike Hull",
    date: "June 22, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    href: "/blog/ai-voice-translation-medicaid-contact-centers",
  },
  {
    id: 3,
    category: "AI in Contact Centers",
    title: "Why Your Favorite AI Can't Do What Anna Does",
    excerpt:
      "Six of the world's most advanced foundation models — ChatGPT, Claude, Llama, DeepSeek, Nemotron, Gemma — evaluated against 20,000+ human-validated interactions. The results reveal why specialization beats scale in contact center QA.",
    author: "Anna Team",
    date: "June 15, 2026",
    readTime: "10 min read",
    image: whyAiHeroImg,
    href: "/blog/why-your-favorite-ai-cant-do-what-anna-does",
  },
  {
    id: 2,
    category: "Thought Leadership",
    title: "Maximizing Your Coaching Program ROI: What the Data Actually Says",
    excerpt:
      "After analyzing over 300,000 agents on the Anna platform, we uncovered the patterns that separate high-performing coaching programs from the ones that just check a box. The findings are backed by millions of scored interactions.",
    author: "Lisa DeFalco, CEO & Founder",
    date: "June 4, 2026",
    readTime: "8 min read",
    image: coachingHeroImg,
    href: "/blog/maximizing-coaching-program-roi",
  },
  {
    id: 6,
    category: "Operations & Performance",
    title: "Transforming Contact Center Performance Through Human Focus Behaviors and Agentic AI",
    excerpt:
      "A proven, data-driven framework for contact center excellence built on three decades of behavioral science research — now amplified by Agentic AI's REACT architecture and three-level performance analysis to deliver measurable outcomes at enterprise scale.",
    author: "Rick Britt, CPO",
    date: "April 29, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1622130944926-6e57d833a9d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXR1cmUlMjBwcm9mZXNzaW9uYWwlMjBleGVjdXRpdmUlMjB0ZWFtJTIwZGlzY3Vzc2lvbiUyMG9mZmljZSUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc3NzY3MTAxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    href: "/blog/transforming-contact-center-performance",
  },
  {
    id: 0,
    category: "AI in Contact Centers",
    title: "Trust & Transparency in Agentic AI for Contact Centers",
    excerpt:
      "Your Agentic AI bots are making mistakes — just like your human agents. Here's why the behavioral science that's driven contact center excellence for three decades must now be applied to autonomous AI systems, and what that looks like in practice.",
    author: "Lisa DeFalco, CEO & Founder",
    date: "April 22, 2026",
    readTime: "7 min read",
    image: TRUST_TRANSPARENCY_IMG,
    href: "/blog/trust-transparency-agentic-ai",
  },
];

const categoryVars: Record<string, { color: string; bg: string; border: string }> = {
  "All":                      { color: "var(--brand-navy)",              bg: "rgba(0,0,34,0.06)",              border: "rgba(0,0,34,0.25)" },
  "AI in Contact Centers":    { color: "var(--category-ai-color)",       bg: "var(--category-ai-bg)",          border: "var(--category-ai-border)" },
  "Operations & Performance": { color: "var(--category-ops-color)",      bg: "var(--category-ops-bg)",         border: "var(--category-ops-border)" },
  "Coaching & QA":            { color: "var(--category-coaching-color)", bg: "var(--category-coaching-bg)",   border: "var(--category-coaching-border)" },
  "Leadership Insights":      { color: "var(--category-leadership-color)", bg: "var(--category-leadership-bg)", border: "var(--category-leadership-border)" },
  "Industry Trends":          { color: "var(--category-trends-color)",   bg: "var(--category-trends-bg)",     border: "var(--category-trends-border)" },
  "Thought Leadership":       { color: "var(--category-thought-color)",  bg: "var(--category-thought-bg)",    border: "var(--category-thought-border)" },
};

const DEFAULT_VARS = categoryVars["AI in Contact Centers"];

function CategoryPill({ category }: { category: string }) {
  const vars = categoryVars[category] ?? DEFAULT_VARS;
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] px-3 py-1 rounded-md"
      style={{
        fontFamily: "Verdana, sans-serif",
        color: vars.color,
        background: vars.bg,
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: vars.border,
      }}
    >
      <Tag className="w-2.5 h-2.5" />
      {category}
    </span>
  );
}

export function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const navigate = useNavigate();

  const trimmed = searchQuery.trim().toLowerCase();

  const filtered = POSTS.filter((p) => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch =
      !trimmed ||
      p.title.toLowerCase().includes(trimmed) ||
      p.excerpt.toLowerCase().includes(trimmed) ||
      p.author.toLowerCase().includes(trimmed) ||
      p.category.toLowerCase().includes(trimmed);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white">

      {/* ── Page Hero ── */}
      <section className="relative bg-[#000022] pt-32 pb-6 overflow-hidden">
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(88,137,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(88,137,212,1) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
        {/* Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(245,211,72,0.12) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 container mx-auto px-6 text-center">
          {/* Decorative accent */}
          

          {/* Headline */}
          <div className="inline-block mb-6">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              <span className="relative inline-block pb-3">
                Blog &amp; Thought Leadership
                <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#5889D4] via-[#BDDD8D] to-[#F5D348] rounded-full"></span>
              </span>
            </h1>
          </div>

          {/* Value statement */}
          <p className="text-white/90 max-w-2xl leading-relaxed mx-auto text-[16px] mb-10">
            Expert insights on AI-powered contact centers, quality assurance automation, and Human Focus Behaviors—helping leaders improve customer satisfaction, agent performance, and operational efficiency through proven Agentic AI frameworks.
          </p>

          {/* CTAs */}
          
        </div>
      </section>

      {/* ── Featured Post ── */}
      <section className="relative bg-[#000022] pt-4 pb-0 overflow-hidden">
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(88,137,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(88,137,212,1) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
        {/* Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(88,137,212,0.14) 0%, transparent 70%)" }}
        />
        <div className="relative z-10 container mx-auto px-6">
          <div
            className="relative overflow-hidden rounded-xl group cursor-pointer -mx-6 lg:mx-0"
            style={{ borderBottom: "1px solid rgba(88,137,212,0.15)" }}
            onClick={() => navigate(FEATURED.href)}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative overflow-hidden" style={{ minHeight: "320px" }}>
                <img
                  src={FEATURED.image}
                  alt={FEATURED.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 hidden lg:block" style={{ background: "linear-gradient(to right, transparent 60%, rgba(0,0,34,1) 100%)" }} />
                <div className="absolute inset-0 lg:hidden" style={{ background: "linear-gradient(to top, rgba(0,0,34,1) 0%, transparent 35%)" }} />
              </div>

              {/* Content */}
              <div className="relative bg-[#000022] flex flex-col justify-center px-8 sm:px-12 py-12 lg:py-16">
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className="text-xs uppercase tracking-[0.2em] px-3 py-1 rounded-md"
                    style={{
                      fontFamily: "Verdana, sans-serif",
                      color: "#F5D348",
                      background: "rgba(245,211,72,0.10)",
                      border: "1px solid rgba(245,211,72,0.35)",
                    }}
                  >
                    Featured
                  </span>
                  <CategoryPill category={FEATURED.category} />
                </div>
                <h2
                  className="text-white mb-5 leading-snug"
                  style={{ fontFamily: "Verdana, sans-serif", fontSize: "clamp(20px, 2.5vw, 28px)" }}
                >
                  {FEATURED.title}
                </h2>
                <p
                  className="leading-relaxed mb-8"
                  style={{ fontFamily: "Verdana, sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.6)" }}
                >
                  {FEATURED.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4" style={{ fontFamily: "Verdana, sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>
                    <span>{FEATURED.date}</span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      {FEATURED.readTime}
                    </span>
                  </div>
                  <span
                    className="flex items-center gap-2 text-[#5889D4] transition-all duration-300 group-hover:gap-3"
                    style={{ fontFamily: "Verdana, sans-serif", fontSize: "12px", letterSpacing: "0.1em" }}
                  >
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Filter + Grid ── */}
      <section className="bg-[#F7F8FA] py-16 sm:py-20">
        <div className="container mx-auto px-6">

          {/* Category filters + Search — same row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12 sm:mb-16">

            {/* Category pills */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                const vars = categoryVars[cat] ?? DEFAULT_VARS;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className="px-4 py-2 text-xs uppercase tracking-[0.14em] transition-all duration-300 rounded-md"
                    style={{
                      fontFamily: "Verdana, sans-serif",
                      background: isActive ? vars.bg : "transparent",
                      color: isActive ? vars.color : "var(--brand-steel)",
                      borderWidth: "1px",
                      borderStyle: "solid",
                      borderColor: isActive ? vars.border : "rgba(80,101,129,0.3)",
                      display: cat === "All" || POSTS.some(p => p.category === cat) ? "inline-flex" : "none",
                    }}
                    onMouseEnter={e => {
                      if (!isActive) {
                        (e.currentTarget as HTMLButtonElement).style.color = vars.color;
                        (e.currentTarget as HTMLButtonElement).style.borderColor = vars.border;
                        (e.currentTarget as HTMLButtonElement).style.background = vars.bg;
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isActive) {
                        (e.currentTarget as HTMLButtonElement).style.color = "var(--brand-steel)";
                        (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(80,101,129,0.3)";
                        (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                      }
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Sort indicator + Search input — right-aligned */}
            <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
              <span
                style={{
                  fontFamily: "Verdana, sans-serif",
                  fontSize: "11px",
                  color: "var(--brand-steel)",
                  whiteSpace: "nowrap",
                }}
              >
                Newest first
              </span>
            <div className="shrink-0 w-full sm:w-56">
              <div
                className="flex items-center gap-2.5 px-3.5 py-2.5 bg-white transition-all duration-300 rounded-md"
                style={{ border: "1px solid rgba(88,137,212,0.25)", boxShadow: "0 2px 8px rgba(0,0,34,0.05)" }}
              >
                <Search className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--brand-blue)" }} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles…"
                  aria-label="Search blog articles"
                  className="flex-1 min-w-0 bg-transparent outline-none"
                  style={{ fontFamily: "Verdana, sans-serif", fontSize: "12px", color: "var(--brand-navy)" }}
                  onFocus={e => {
                    const p = e.currentTarget.parentElement as HTMLElement;
                    p.style.borderColor = "rgba(88,137,212,0.6)";
                    p.style.boxShadow = "0 0 0 3px rgba(88,137,212,0.12)";
                  }}
                  onBlur={e => {
                    const p = e.currentTarget.parentElement as HTMLElement;
                    p.style.borderColor = "rgba(88,137,212,0.25)";
                    p.style.boxShadow = "0 2px 8px rgba(0,0,34,0.05)";
                  }}
                />
                {trimmed && (
                  <button
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="shrink-0 transition-opacity duration-200 hover:opacity-60"
                  >
                    <X className="w-3 h-3" style={{ color: "#506581" }} />
                  </button>
                )}
              </div>
              {trimmed && (
                <p
                  className="mt-1.5 text-right"
                  style={{ fontFamily: "Verdana, sans-serif", fontSize: "10px", color: "#506581" }}
                >
                  {filtered.length === 0
                    ? "No results"
                    : `${filtered.length} article${filtered.length === 1 ? "" : "s"} found`}
                </p>
              )}
            </div>
            </div>
          </div>

          {/* Post Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filtered.map((post) => (
              <article
                key={post.id}
                className="group bg-white cursor-pointer flex flex-col overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1"
                style={{ boxShadow: "0 2px 12px rgba(0,0,34,0.06)", border: "1px solid rgba(88,137,212,0.1)" }}
                onClick={() => {
                  if ('href' in post && post.href) {
                    window.scrollTo(0, 0);
                    navigate(post.href);
                  }
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(88,137,212,0.14)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.25)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,34,0.06)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(88,137,212,0.1)";
                }}
              >
                {/* Image */}
                <div className="relative overflow-hidden w-full" style={{ height: "200px" }}>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <h3
                    className="text-[#000022] mb-3 leading-snug"
                    style={{ fontFamily: "Verdana, sans-serif", fontSize: "15px" }}
                  >
                    {post.title}
                  </h3>
                  <p
                    className="leading-relaxed mb-4 flex-1"
                    style={{ fontFamily: "Verdana, sans-serif", fontSize: "13px", color: "#506581" }}
                  >
                    {post.excerpt}
                  </p>

                  {/* Category pill */}
                  <div className="mb-4">
                    <CategoryPill category={post.category} />
                  </div>

                  {/* Meta + CTA */}
                  <div
                    className="flex items-center justify-between pt-4"
                    style={{ borderTopWidth: "1px", borderTopStyle: "solid", borderTopColor: "rgba(88,137,212,0.12)" }}
                  >
                    <div
                      className="flex items-center gap-3"
                      style={{ fontFamily: "Verdana, sans-serif", fontSize: "11px", color: "#506581" }}
                    >
                      <span>{post.date}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <span
                      className="flex items-center gap-1.5 transition-all duration-300 group-hover:gap-2.5"
                      style={{ fontFamily: "Verdana, sans-serif", fontSize: "11px", color: "var(--brand-blue)", letterSpacing: "0.08em" }}
                    >
                      Read <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* No results */}
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <Search className="w-10 h-10 mx-auto mb-4 opacity-20" style={{ color: "var(--brand-blue)" }} />
              <p style={{ fontFamily: "Verdana, sans-serif", fontSize: "15px", color: "var(--brand-navy)" }}>
                No articles match{trimmed ? ` "${searchQuery}"` : " this category"}.
              </p>
              <p className="mt-2" style={{ fontFamily: "Verdana, sans-serif", fontSize: "13px", color: "var(--brand-steel)" }}>
                {trimmed ? "Try different keywords or " : ""}
                <button
                  onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                  style={{ fontFamily: "Verdana, sans-serif", fontSize: "13px", color: "var(--brand-blue)", background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}
                >
                  clear all filters
                </button>
                .
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── Newsletter CTA ── */}
      <section className="relative bg-[#000022] py-20 sm:py-24 overflow-hidden hidden">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none hidden"
          style={{
            backgroundImage: `linear-gradient(rgba(88,137,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(88,137,212,1) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(245,211,72,0.3), transparent)" }} />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-8 bg-[#F5D348]/40" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[#F5D348] opacity-60" />
            <div className="h-px w-8 bg-[#F5D348]/40" />
          </div>
          <h2
            className="text-white mb-4"
            style={{ fontFamily: "Verdana, sans-serif", fontSize: "clamp(24px, 4vw, 38px)" }}
          >
            Stay Ahead of the Curve
          </h2>
          <p
            className="mx-auto mb-10 leading-relaxed"
            style={{ fontFamily: "Verdana, sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.55)", maxWidth: "420px" }}
          >
            Get the latest insights on AI, CX, and contact center innovation delivered directly to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch justify-center gap-3 sm:gap-0 max-w-md mx-auto">
            {/* On desktop: single unified border wraps both elements */}
            <div
              className="hidden sm:flex flex-row items-stretch w-full rounded-md overflow-hidden"
              style={{ border: "1px solid rgba(88,137,212,0.4)" }}
            >
              <input
                type="email"
                placeholder="Your work email"
                className="flex-1 bg-transparent text-white text-sm px-5 py-3.5 outline-none"
                style={{ fontFamily: "Verdana, sans-serif" }}
              />
              <button
                className="px-7 py-3.5 text-[#000022] text-xs uppercase tracking-[0.18em] transition-all duration-300 whitespace-nowrap shrink-0"
                style={{ fontFamily: "Verdana, sans-serif", background: "#F5D348" }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#ffe566"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "#F5D348"; }}
                onClick={() => setSubscribed(true)}
              >
                Subscribe
              </button>
            </div>
            {/* On mobile: stacked with individual borders */}
            <input
              type="email"
              placeholder="Your work email"
              className="sm:hidden w-full bg-transparent text-white text-sm px-5 py-3.5 outline-none rounded-md"
              style={{ fontFamily: "Verdana, sans-serif", border: "1px solid rgba(88,137,212,0.4)" }}
            />
            <button
              className="sm:hidden w-full px-7 py-3.5 text-[#000022] text-xs uppercase tracking-[0.18em] transition-all duration-300 whitespace-nowrap rounded-md"
              style={{ fontFamily: "Verdana, sans-serif", background: "#F5D348" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#ffe566"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "#F5D348"; }}
              onClick={() => setSubscribed(true)}
            >
              Subscribe
            </button>
          </div>
          {subscribed && (
            <p
              className="mt-4 text-center"
              style={{ fontFamily: "Verdana, sans-serif", fontSize: "13px", color: "#F5D348" }}
              role="status"
            >
              Thanks! You're subscribed — great insights are on their way.
            </p>
          )}
        </div>
      </section>

    </div>
  );
}