import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { FAQPage } from "./pages/FAQPage";
import { ProductPage } from "./pages/ProductPage";
import { AboutUs } from "./pages/AboutUs";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { EventPage } from "./pages/EventPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostTrustTransparency } from "./pages/BlogPostTrustTransparency";
import { BlogPostHumanFocus } from "./pages/BlogPostHumanFocus";
import { BlogPostCoachingROI } from "./pages/BlogPostCoachingROI";
import { BlogPostWhyAI } from "./pages/BlogPostWhyAI";
import { AnnaSummit2026Agenda } from "./pages/AnnaSummit2026Agenda";
import { BlogPostAITranslation } from "./pages/BlogPostAITranslation";

function AppContent() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/AnnaSummit2026" || location.pathname === "/event" || location.pathname === "/AnnaSummit2026Agenda";
  const hideFooter = location.pathname === "/AnnaSummit2026" || location.pathname === "/event";

  return (
    <div className="min-h-screen bg-white">
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/trust-transparency-agentic-ai" element={<BlogPostTrustTransparency />} />
        <Route path="/blog/transforming-contact-center-performance" element={<BlogPostHumanFocus />} />
        <Route path="/blog/maximizing-coaching-program-roi" element={<BlogPostCoachingROI />} />
        <Route path="/blog/why-your-favorite-ai-cant-do-what-anna-does" element={<BlogPostWhyAI />} />
        <Route path="/blog/ai-voice-translation-medicaid-contact-centers" element={<BlogPostAITranslation />} />
        <Route path="/AnnaSummit2026" element={<EventPage />} />
        <Route path="/AnnaSummit2026Agenda" element={<AnnaSummit2026Agenda />} />
        <Route path="/event" element={<Navigate to="/AnnaSummit2026" replace />} />
      </Routes>
      {!hideFooter && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}