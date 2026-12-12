import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Faq from "./pages/Faq";
import { Services, ServiceDetail, Simple } from "./pages/Services";
export default function App() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return (
    <>
      <Navbar />
      <main className="min-h-[60vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/faq" element={<Faq />} />
          {["products", "insights", "about", "careers", "contact"].map((p) => <Route key={p} path={`/${p}`} element={<Simple title={p[0].toUpperCase() + p.slice(1)} />} />)}
        </Routes>
      </main>
      <Footer />
    </>
  );
}
