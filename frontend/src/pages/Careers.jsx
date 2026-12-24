import PageHeader, { Cta } from "../components/PageHeader";
import { roles, perks, contact } from "../config/site";
export function Careers() {
  return (<>
    <PageHeader title="Careers" lead="Join a small team doing serious work. Send your CV and we will reply within a week." />
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <h2 className="mb-6 text-2xl font-semibold">Open roles</h2>
      <div className="border-t border-line">
        {roles.map(([t, d, loc, type]) => (
          <div key={t} className="grid items-center gap-2 border-b border-line py-5 hover:bg-surface-hover md:grid-cols-[2fr_1fr_1fr_1fr_auto] md:px-3">
            <h3 className="text-lg font-semibold">{t}</h3><p className="text-muted">{d}</p><p className="text-muted">{loc}</p><p className="text-muted">{type}</p>
            <a href={`mailto:${contact.email}?subject=Application: ${t}`} className="text-sm font-medium">Apply <span className="ml-1 bg-accent px-1.5 text-white">›</span></a>
          </div>
        ))}
      </div>
    </section>
  </>);
}
export function Life() {
  return (<>
    <PageHeader title="Life at the company" lead="We care about how you work as much as what you build." />
    <section className="mx-auto grid max-w-7xl gap-4 px-6 pb-24 sm:grid-cols-2 lg:grid-cols-4">
      {perks.map(([t, d]) => <div key={t} className="bg-surface p-6"><div className="mb-4 h-0.5 w-8 bg-accent" /><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2 text-muted">{d}</p></div>)}
    </section>
    <Cta />
  </>);
}
