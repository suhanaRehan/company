import { Link } from "react-router-dom";
import { site, nav } from "../config/site";
export default function Footer() {
  return (
    <footer className="relative bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div><p className="text-xl font-bold">{site.name}</p><p className="mt-3 max-w-xs text-muted">{site.intro}</p></div>
        <ul className="space-y-2 text-sm">{[...nav.map((n) => [n.label, n.to]), ["FAQ", "/faq"]].map(([l, t]) => <li key={l}><Link to={t} className="hover:underline">{l}</Link></li>)}</ul>
        <p className="text-sm text-muted">hello@yourcompany.com<br />+91 00000 00000</p>
      </div>
      <p className="border-t border-line px-6 py-4 text-center text-xs text-muted">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
