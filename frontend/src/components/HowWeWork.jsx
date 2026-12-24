import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { steps, stepExtras } from "../config/site";
// Pinned section: the whole background changes colour per step as you scroll.
export default function HowWeWork() {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setI(Math.min(steps.length - 1, Math.floor(v * steps.length))));
  const ex = stepExtras[i];
  return (
    <section ref={ref} style={{ height: `${steps.length * 70 + 30}vh` }} className="relative">
      <motion.div animate={{ backgroundColor: ex.bg, color: ex.fg }} transition={{ duration: 0.6 }} className="sticky top-16 flex h-[calc(100vh-4rem)] items-center">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 md:grid-cols-[14rem_1fr_auto]">
          <div>
            <div className="mb-4 h-1 w-16 bg-current" />
            <h2 className="text-3xl font-semibold">How we work</h2>
            <ol className="mt-8 space-y-3 text-sm">
              {steps.map(([t], n) => <li key={t} className={`flex items-center gap-3 transition-opacity duration-300 ${n === i ? "opacity-100" : "opacity-50"}`}><span className={`h-0.5 bg-current transition-all duration-500 ${n <= i ? "w-8" : "w-3"}`} />{t}</li>)}
            </ol>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.35 }}>
              <p className="text-xl opacity-70">0{i + 1}</p>
              <h3 className="mt-2 text-5xl font-semibold md:text-7xl">{steps[i][0]}</h3>
              <p className="mt-4 max-w-md text-lg opacity-90">{steps[i][1]}</p>
              <ul className="mt-8 space-y-3">{ex.points.map((p) => <li key={p} className="flex items-center gap-3"><span className="h-0.5 w-5 bg-current" />{p}</li>)}</ul>
            </motion.div>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.img key={i} src={ex.image} alt="" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.4 }} className="hidden w-80 md:block lg:w-[28rem]" />
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
