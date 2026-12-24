import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { hero, groups, featured, stats, whyUs, visuals } from "../config/site";
import FlipCard from "../components/FlipCard";
import HowWeWork from "../components/HowWeWork";
import InsightsCarousel from "../components/InsightsCarousel";

export default function Home() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.92]);
  const lines = hero.title.split(" ");
  const half = Math.ceil(lines.length / 2);
  const src = hero.media.src;
  const video = /\.(mp4|webm)$/i.test(src);
  return (
    <>
      <section className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div aria-hidden animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }} transition={{ duration: 18, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle at 30% 40%, #ff5a1f55, transparent 45%), radial-gradient(circle at 80% 70%, #ff5a1f33, transparent 40%)", backgroundSize: "200% 200%" }} />
        {src && (
          <motion.div style={{ opacity }} className="absolute inset-y-0 right-0 w-full md:w-[65%]">
            {video ? <video src={src} autoPlay muted loop playsInline className="h-full w-full object-cover" /> : <img src={src} alt="" className="h-full w-full object-cover" />}
            <div className="absolute inset-0" style={{ background: "linear-gradient(to right, var(--bg) 0%, transparent 65%)" }} />
            <div className="absolute inset-0 bg-bg/40 md:hidden" />
          </motion.div>
        )}
        <motion.div style={{ opacity, scale }} className="relative mx-auto w-full max-w-7xl px-6">
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8 }} style={{ originX: 0 }} className="mb-6 h-1 w-16 bg-accent" />
          {[lines.slice(0, half), lines.slice(half)].map((l, i) => (
            <div key={i} className="overflow-hidden">
              <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.2, 0.8, 0.2, 1] }}
                className={`text-6xl font-bold leading-[1.05] tracking-tight md:text-8xl ${i ? "md:ml-24" : ""}`}>{l.join(" ")}</motion.h1>
            </div>
          ))}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-8 max-w-md">
            <p className="text-lg">{hero.intro}</p>
            <Link to={hero.link[1]} className="mt-4 inline-block font-medium">{hero.link[0]} <span className="ml-1 bg-accent px-1.5 text-white">›</span></Link>
          </motion.div>
        </motion.div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 overflow-hidden border-t border-line py-4">
          <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="flex w-max gap-12 whitespace-nowrap text-sm text-muted">
            {[...groups.flatMap((g) => g.items), ...groups.flatMap((g) => g.items)].map((t, i) => <span key={i} className="flex items-center gap-12">{t}<span className="h-1.5 w-1.5 bg-accent" /></span>)}
          </motion.div>
        </div>
      </section>

      <div className="relative z-10 bg-bg">
        <section className="mx-auto max-w-7xl px-6 py-24">
          <h2 className="mb-10 text-4xl font-semibold">What we do</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {groups.map((g) => <FlipCard key={g.title} tall label="Services" title={g.title} blurb={g.blurb} image={g.image} bg={g.bg} layout={g.layout} more={g.desc} items={g.items} to="/services" />)}
          </div>
        </section>

        <section className="relative">
          <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden" style={{ background: whyUs.color || undefined, color: whyUs.fg || undefined }}>
            {whyUs.image && <><img src={whyUs.image} alt="" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-black/55" /></>}
            <h2 className={`relative px-6 text-center text-6xl font-bold md:text-8xl ${whyUs.image ? "text-white" : ""}`}>Why choose us</h2>
          </div>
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
            {featured.map((f, i) => <FlipCard key={f.label} label={f.label} title={f.title} blurb={f.blurb} more={f.more} to={`/services/${f.to}`}
              image={visuals[i].src} bg={visuals[i].bg} layout={visuals[i].layout} aspect="aspect-[4/3] min-h-[22rem]" />)}
          </div>
        </section>

        <HowWeWork />

        <InsightsCarousel />
      </div>
    </>
  );
}
