import { Link, useParams } from "react-router-dom";
import { groups, slug } from "../config/site";
export function Services() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <h1 className="text-5xl font-semibold">Services</h1>
      {groups.map((g) => (
        <div key={g.title} className="mt-14">
          <h2 className="mb-4 text-xl text-muted">{g.title}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((i) => <Link key={i} to={`/services/${slug(i)}`} className="min-h-32 bg-surface p-6 text-xl font-semibold hover:bg-surface-hover"><div className="mb-3 h-0.5 w-8 bg-accent" />{i}</Link>)}
          </div>
        </div>
      ))}
    </section>
  );
}
export function ServiceDetail() {
  const { id } = useParams();
  const name = groups.flatMap((g) => g.items).find((i) => slug(i) === id);
  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <div className="mb-4 h-1 w-16 bg-accent" />
      <h1 className="text-5xl font-semibold">{name ?? "Service not found"}</h1>
      <p className="mt-6 text-muted">{name ? "Overview, what we offer and our process for this service will be added here from the CMS." : "Pick a service from the Services page."}</p>
      <Link to="/contact" className="mt-8 inline-block bg-accent px-6 py-3 text-white">Talk to us</Link>
    </section>
  );
}
export function Simple({ title }) {
  return <section className="mx-auto max-w-4xl px-6 py-24"><div className="mb-4 h-1 w-16 bg-accent" /><h1 className="text-5xl font-semibold">{title}</h1><p className="mt-6 text-muted">Content coming soon.</p></section>;
}
