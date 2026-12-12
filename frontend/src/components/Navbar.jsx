import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { nav, groups, site, slug } from "../config/site";
import useTheme from "../hooks/useTheme";

export default function Navbar() {
  const [open, setOpen] = useState(null);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [dark, toggle] = useTheme();
  const close = () => { setOpen(null); setMenu(false); };
  return (
    <header className="sticky top-0 z-50 bg-bg" onMouseLeave={() => setOpen(null)} onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" onClick={close} className="flex items-center gap-2 font-bold" aria-label={site.name}>
          <span className="h-6 w-6 bg-accent" /> <span className="hidden sm:inline">{site.name}</span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <div key={n.label} onMouseEnter={() => setOpen(n.mega || n.children ? n.label : null)} className="relative">
              <Link to={n.to} onClick={close} className={`flex items-center gap-1 border-b-2 py-5 text-sm ${open === n.label ? "border-accent" : "border-transparent"}`}>
                {n.label}{(n.mega || n.children) && <span className={`text-xs transition-transform ${open === n.label ? "rotate-180" : ""}`}>⌄</span>}
              </Link>
              {n.children && open === n.label && (
                <div className="absolute left-0 top-full w-56 bg-surface py-2">
                  {n.children.map(([l, to]) => <Link key={l} to={to} onClick={close} className="block px-5 py-2 text-sm hover:bg-surface-hover">{l}</Link>)}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-sm">
          <button onClick={() => setSearch(!search)} aria-label="Search">⌕</button>
          <select aria-label="Language" className="bg-transparent"><option>EN</option><option>हिन्दी</option></select>
          <button onClick={toggle} aria-label="Toggle theme">{dark ? "☀" : "☾"}</button>
          <button className="lg:hidden" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
        </div>
      </div>
      {search && <div className="bg-surface px-6 py-4"><input autoFocus placeholder="Search (coming soon)" className="w-full max-w-7xl bg-transparent text-xl outline-none" /></div>}
      <AnimatePresence>
        {open === "Services" && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute inset-x-0 top-16 hidden bg-surface lg:block">
            <div className="mx-auto grid max-w-7xl grid-cols-4 gap-10 px-6 py-12">
              <Link to="/services" onClick={close} className="text-4xl font-semibold">Services <span className="ml-2 inline-block bg-accent px-2 text-base text-white">›</span></Link>
              {groups.map((g) => (
                <div key={g.title}>
                  <p className="mb-4 text-sm text-muted">{g.title}</p>
                  <ul className="space-y-3">{g.items.map((i) => <li key={i}><Link onClick={close} to={`/services/${slug(i)}`} className="hover:underline">{i}</Link></li>)}</ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {menu && (
        <div className="max-h-[80vh] overflow-auto bg-surface px-6 py-4 lg:hidden">
          {nav.map((n) => <Link key={n.label} to={n.to} onClick={close} className="block border-b border-line py-3">{n.label}</Link>)}
        </div>
      )}
    </header>
  );
}
