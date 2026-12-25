import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { nav, groups, site, slug, articles, faqs } from "../config/site";
import useTheme from "../hooks/useTheme";

export default function Navbar() {
  const [open, setOpen] = useState(null);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const [dark, toggle] = useTheme();
  const { pathname } = useLocation();
  const close = () => { setOpen(null); setMenu(false); setSearch(false); setQ(""); };
  useEffect(close, [pathname]);
  const index = useMemo(() => [
    ...groups.flatMap((g) => g.items.map((i) => ({ t: i, k: "Service", to: `/services/${slug(i)}` }))),
    ...articles.map((a) => ({ t: a.title, k: "Insight", to: `/insights/${a.slug}` })),
    ...faqs.map((f) => ({ t: f[1], k: "FAQ", to: "/faq" })),
    ...nav.map((n) => ({ t: n.label, k: "Page", to: n.to })),
  ], []);
  const results = q.trim() ? index.filter((r) => r.t.toLowerCase().includes(q.toLowerCase())).slice(0, 7) : [];
  return (
    <header className="sticky top-0 z-50 bg-bg" onMouseLeave={() => setOpen(null)} onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2 font-bold" aria-label={site.name}>
          {site.logo ? <img src={site.logo} alt="" className="h-8 w-auto" /> : <span className="h-6 w-6 bg-accent" />} <span className="hidden sm:inline">{site.name}</span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <div key={n.label} onMouseEnter={() => setOpen(n.mega || n.children ? n.label : null)} className="relative">
              <Link to={n.to} className={`flex items-center gap-1 border-b-2 py-5 text-sm ${open === n.label || pathname === n.to ? "border-accent" : "border-transparent"}`}>
                {n.label}{(n.mega || n.children) && <span className={`text-xs transition-transform ${open === n.label ? "rotate-180" : ""}`}>⌄</span>}
              </Link>
              {n.children && open === n.label && (
                <div className="absolute left-0 top-full w-56 bg-surface py-2">
                  {n.children.map(([l, to]) => <Link key={l} to={to} className="block px-5 py-2 text-sm hover:bg-surface-hover">{l}</Link>)}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-sm">
          <button onClick={() => setSearch(!search)} aria-label="Search">⌕</button>
          <select aria-label="Language" className="bg-transparent"><option>EN</option><option>हिन्दी</option></select>
          <button onClick={toggle} aria-label="Toggle theme">{dark ? "☀" : "☾"}</button>
          <button className="lg:hidden" onClick={() => setMenu(!menu)} aria-label="Menu">{menu ? "✕" : "☰"}</button>
        </div>
      </div>
      {search && (
        <div className="absolute inset-x-0 top-16 bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-5">
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search services, insights, FAQs" className="w-full bg-transparent text-2xl outline-none" />
            {q.trim() && (
              <ul className="mt-4 border-t border-line">
                {results.map((r, i) => <li key={i}><Link to={r.to} className="flex justify-between py-3 hover:bg-surface-hover"><span>{r.t}</span><span className="text-sm text-muted">{r.k}</span></Link></li>)}
                {!results.length && <li className="py-3 text-muted">No results. Try another word.</li>}
              </ul>
            )}
          </div>
        </div>
      )}
      <AnimatePresence>
        {open === "Services" && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute inset-x-0 top-16 hidden bg-surface lg:block">
            <div className="mx-auto grid max-w-7xl grid-cols-4 gap-10 px-6 py-12">
              <Link to="/services" className="text-4xl font-semibold">Services <span className="ml-2 inline-block bg-accent px-2 text-base text-white">›</span></Link>
              {groups.map((g) => (
                <div key={g.title}>
                  <p className="mb-4 text-sm text-muted">{g.title}</p>
                  <ul className="space-y-3">{g.items.map((i) => <li key={i}><Link to={`/services/${slug(i)}`} className="hover:underline">{i}</Link></li>)}</ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {menu && (
        <div className="max-h-[80vh] overflow-auto bg-surface px-6 py-2 lg:hidden">
          {nav.map((n) => (
            <div key={n.label} className="border-b border-line py-3">
              <Link to={n.to} className="font-medium">{n.label}</Link>
              {(n.children || n.mega) && (
                <div className="mt-2 flex flex-col gap-2 pl-4 text-sm text-muted">
                  {(n.children || groups.map((g) => [g.title, "/services"])).map(([l, to]) => <Link key={l} to={to}>{l}</Link>)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
