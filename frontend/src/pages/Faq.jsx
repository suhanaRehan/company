import { useState } from "react";
import { Link } from "react-router-dom";
import { faqs } from "../config/site";
export default function Faq({ preview }) {
  const cats = ["All", ...new Set(faqs.map((f) => f[0]))];
  const [cat, setCat] = useState("All"); const [q, setQ] = useState(""); const [open, setOpen] = useState(null);
  let list = faqs.filter((f) => (cat === "All" || f[0] === cat) && (f[1] + f[2]).toLowerCase().includes(q.toLowerCase()));
  if (preview) list = faqs.slice(0, 4);
  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <div className="mb-4 h-1 w-16 bg-accent" />
      <h1 className="text-4xl font-semibold">Frequently asked questions</h1>
      {!preview && <>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions" className="mt-8 w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-accent" />
        <div className="mt-4 flex flex-wrap gap-2">{cats.map((c) => <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 text-sm ${cat === c ? "bg-accent text-white" : "bg-surface"}`}>{c}</button>)}</div>
      </>}
      <div className="mt-8 border-t border-line">
        {list.map(([, question, a]) => (
          <div key={question} className="border-b border-line">
            <button onClick={() => setOpen(open === question ? null : question)} className="flex w-full items-center justify-between py-5 text-left text-lg hover:bg-surface-hover">
              {question}<span className="px-3">{open === question ? "−" : "+"}</span>
            </button>
            {open === question && <p className="pb-5 text-muted">{a}</p>}
          </div>
        ))}
        {!list.length && <p className="py-6 text-muted">No questions match. Try a different word.</p>}
      </div>
      {preview ? <Link to="/faq" className="mt-6 inline-block font-medium">See all questions <span className="ml-1 bg-accent px-1.5 text-white">›</span></Link>
        : <p className="mt-8 text-muted">Didn't find your answer? <Link to="/contact" className="text-accent-text underline">Contact us</Link></p>}
    </section>
  );
}
