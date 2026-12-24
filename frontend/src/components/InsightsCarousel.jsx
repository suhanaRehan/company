import { useRef } from "react";
import { Link } from "react-router-dom";
import { articles, visuals } from "../config/site";
// Scrolls sideways (swipe, arrows or trackpad). Hover shows the summary over the picture.
export default function InsightsCarousel() {
  const ref = useRef(null);
  const go = (d) => { const el = ref.current; el.scrollBy({ left: d * (el.firstChild.offsetWidth + 16), behavior: "smooth" }); };
  const btn = "h-11 w-11 bg-surface text-xl hover:bg-accent hover:text-white";
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-10 flex items-end justify-between gap-4">
        <h2 className="text-4xl font-semibold">Latest insights</h2>
        <div className="flex items-center gap-3">
          <Link to="/insights" className="mr-4 hidden font-medium sm:block">All insights <span className="ml-1 bg-accent px-1.5 text-white">›</span></Link>
          <button onClick={() => go(-1)} aria-label="Previous" className={btn}>‹</button>
          <button onClick={() => go(1)} aria-label="Next" className={btn}>›</button>
        </div>
      </div>
      <div ref={ref} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {articles.map((a, i) => {
          const v = visuals[i % 4];
          return (
            <Link key={a.slug} to={`/insights/${a.slug}`} className="group flex w-[85%] shrink-0 snap-start flex-col bg-surface sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]">
              <div className="relative aspect-[16/10] overflow-hidden" style={{ background: v.bg }}>
                <img src={v.src} alt="" className="h-full w-full object-cover object-[50%_75%] transition-transform duration-700 group-hover:scale-105" />
                <div style={{ background: v.bg, color: v.bg === "#e8dfcf" ? "#1c1917" : "#ffffff" }} className="absolute inset-0 flex flex-col p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <p className="text-sm leading-6">{a.excerpt}</p>
                  <ul className="mt-4 space-y-2 text-sm">{a.takeaways.slice(0, 2).map((t) => <li key={t} className="flex gap-3"><span className="mt-2.5 h-0.5 w-4 shrink-0 bg-current" />{t}</li>)}</ul>
                  <span className="mt-auto text-sm font-medium">{a.read} min read ›</span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 h-0.5 w-8 bg-accent" />
                <p className="text-sm text-muted">{a.category} · {a.date}</p>
                <h3 className="mt-3 text-xl font-semibold leading-snug">{a.title}</h3>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
