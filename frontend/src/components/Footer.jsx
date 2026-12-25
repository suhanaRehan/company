import { Link } from "react-router-dom";
import { site, groups } from "../config/site";
const col = (title, links) => (
  <div>
    <p className="mb-4 text-sm text-muted">{title}</p>
    <ul className="space-y-3 text-sm">{links.map(([l, to]) => <li key={l}><Link to={to} className="hover:underline">{l}</Link></li>)}</ul>
  </div>
);
export default function Footer() {
  return (
    <footer className="relative bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          {site.logo && <img src={site.logo} alt="" className="mb-3 h-10 w-auto" />}<p className="text-xl font-bold">{site.name}</p>
          <p className="mt-3 max-w-xs text-muted">{site.intro}</p>
        </div>
        {col("Company", [["About Us", "/about"], ["Careers", "/careers"], ["Insights", "/insights"], ["Products", "/products"], ["FAQ", "/faq"]])}
        {col("Services", groups.map((g) => [g.title, "/services"]))}
        <div>
          <p className="mb-4 text-sm text-muted">Contact</p>
          <p className="text-sm leading-7">hello@yourcompany.com<br />+91 00000 00000</p>
          <Link to="/contact" className="mt-4 inline-block bg-accent px-5 py-2 text-sm text-white">Contact us</Link>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/terms" className="hover:underline">Terms of Use</Link>
            <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link to="/cookies" className="hover:underline">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
