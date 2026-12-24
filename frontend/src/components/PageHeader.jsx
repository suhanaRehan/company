import { Link } from "react-router-dom";
export default function PageHeader({ title, lead }) {
  return (
    <header className="mx-auto max-w-7xl px-6 pb-12 pt-24">
      <div className="mb-4 h-1 w-16 bg-accent" />
      <h1 className="text-5xl font-semibold md:text-6xl">{title}</h1>
      {lead && <p className="mt-6 max-w-2xl text-lg text-muted">{lead}</p>}
    </header>
  );
}
export const Cta = () => (
  <section className="bg-surface">
    <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center">
      <h2 className="text-3xl font-semibold">Have a project in mind?</h2>
      <Link to="/contact" className="bg-accent px-8 py-3 text-white">Talk to us</Link>
    </div>
  </section>
);
