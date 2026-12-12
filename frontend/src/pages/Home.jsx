import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { site, groups, featured, stats, steps, faqs } from "../config/site";
import FlipCard from "../components/FlipCard";
import Faq from "./Faq";

export default function Home() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.92]);
  const lines = site.tagline.split(" ");
  const half = Math.ceil(lines.length / 2);
  return (
    <>
      {/* Hero: pinned, fades and shrinks while the next section slides over it */}
      <section className="sticky top-0 -z-0 flex h-screen items-center overflow-hidden">
        <motion.div aria-hidden animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }} transition={{ duration: 18, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle at 30% 40%, #ff5a1f55, transparent 45%), radial-gradient(circle at 80% 70%, #ff5a1f33, transparent 40%)", backgroundSize: "200% 200%" }} />
        <motion.div style={{ opacity, scale }} className="relative mx-auto w-full max-w-7xl px-6">
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8 }} style={{ originX: 0 }} className="mb-6 h-1 w-16 bg-accent" />
          {[lines.slice(0, half), lines.slice(half)].map((l, i) => (
            <div key={i} className="overflow-hidden">
              <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.2, 0.8, 0.2, 1] }}
                className={`text-6xl font-bold leading-[1.05] tracking-tight md:text-8xl ${i ? "md:ml-24" : ""}`}>{l.join(" ")}</motion.h1>
            </div>
          ))}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-8 max-w-md">
            <p className="text-muted">{site.intro}</p>
            <Link to="/services" className="mt-4 inline-block font-medium">See what we do <span className="ml-1 bg-accent px-1.5 text-white">›</span></Link>
          </motion.div>
        </motion.div>
      </section>

      <div className="relative z-10 bg-bg">
        <section className="mx-auto max-w-7xl px-6 py-24">
          <h2 className="mb-10 text-4xl font-semibold">What we do</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {groups.map((g) => (
              <FlipCard key={g.title} tall label="Services" title={g.title}
                more={`${g.blurb} ${g.items.slice(0, 3).join(", ")} and more.`} to="/services" />
            ))}
          </div>
        </section>

        {/* Pinned heading with panels sliding over it */}
        <section className="relative">
          <div className="sticky top-0 flex h-screen items-center justify-center"><h2 className="px-6 text-center text-6xl font-bold md:text-8xl">Why choose us</h2></div>
          <div className="relative z-10 -mt-[40vh] space-y-24 pb-24">
            {stats.map(([n, l], i) => (
              <div key={l} className={`mx-auto w-[min(90%,34rem)] bg-surface p-10 ${i % 2 ? "md:ml-[55%]" : "md:ml-[12%]"}`}>
                <p className="text-6xl font-bold text-accent-text">{n}</p><p className="mt-2 text-muted">{l}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24">
          <h2 className="mb-10 text-4xl font-semibold">Where we help most</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {featured.map((f) => <FlipCard key={f.label} label={f.label} title={f.title} more={f.more} to={`/services/${f.to}`} />)}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24">
          <h2 className="mb-10 text-4xl font-semibold">How we work</h2>
          <div className="grid gap-px bg-line md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <motion.div key={t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} className="bg-bg p-6">
                <p className="text-accent-text">{i + 1}</p><h3 className="mt-2 text-xl font-semibold">{t}</h3><p className="mt-2 text-muted">{d}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <Faq preview />
      </div>
    </>
  );
}
