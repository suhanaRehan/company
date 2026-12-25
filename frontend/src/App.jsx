import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";
import Home from "./pages/Home";
import Faq from "./pages/Faq";
import Legal from "./pages/Legal";
import Contact from "./pages/Contact";
import { Services, ServiceDetail } from "./pages/Services";
import { About, Leadership, Approach } from "./pages/About";
import { Careers, Life, Job } from "./pages/Careers";
import { Insights, Article, Products } from "./pages/Insights";
import { site } from "./config/site";
export default function App() {
  const location = useLocation();
  const { pathname } = location;
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    window.scrollTo(0, 0);
    const last = pathname.split("/").filter(Boolean).pop();
    document.title = last ? `${last.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase())} | ${site.name}` : `${site.name} | ${site.tagline}`;
  }, [pathname]);
  return (
    <>
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent" />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main key={pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="min-h-[60vh]">
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/products" element={<Products />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:id" element={<Article />} />
            <Route path="/about" element={<About />} />
            <Route path="/about/leadership" element={<Leadership />} />
            <Route path="/about/approach" element={<Approach />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/careers/life" element={<Life />} />
            <Route path="/careers/:id" element={<Job />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/terms" element={<Legal doc="terms" />} />
            <Route path="/privacy" element={<Legal doc="privacy" />} />
            <Route path="/cookies" element={<Legal doc="cookies" />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <CookieBanner />
    </>
  );
}
