import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { articles, products, visuals } from "../config/site";
export function Insights() {
  return (<>
    <PageHeader title="Insights" lead="Short, practical articles on AI, software and security." />
    <section className="mx-auto grid max-w-7xl gap-4 px-6 pb-24 md:grid-cols-3">
      {articles.map((a) => (
        <Link key={a.slug} to={`/insights/${a.slug}`} className="flex min-h-72 flex-col bg-surface p-6 hover:bg-surface-hover">
          <div className="mb-4 h-0.5 w-8 bg-accent" /><p className="text-sm text-muted">{a.category} · {a.date}</p>
          <h3 className="mt-3 text-2xl font-semibold leading-snug">{a.title}</h3>
          <p className="mt-3 line-clamp-3 text-muted">{a.excerpt}</p>
          <span className="mt-auto pt-6 text-sm font-medium">Read <span className="ml-1 bg-accent px-1.5 text-white">›</span></span>
        </Link>
      ))}
    </section>
  </>);
}
export function Article() {
  const { id } = useParams(); const n = articles.findIndex((x) => x.slug === id); const a = articles[n];
  if (!a) return <PageHeader title="Article not found" lead="Try the Insights page." />;
  const v = visuals[n % 4];
  return (<>
    <header className="mx-auto max-w-4xl px-6 pb-10 pt-24">
      <div className="mb-4 h-1 w-16 bg-accent" />
      <p className="text-sm text-muted">{a.category} · {a.date} · {a.read} min read · {a.author}</p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">{a.title}</h1>
      <p className="mt-6 text-xl text-muted">{a.excerpt}</p>
    </header>
    <img src={v.src} alt="" className="mx-auto aspect-[21/9] w-full max-w-6xl object-cover object-[50%_75%]" />
    <article className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[1fr_20rem]">
      <div className="max-w-3xl">
        {a.sections.map(([h, ps]) => <section key={h} className="mb-12"><h2 className="text-2xl font-semibold">{h}</h2>{ps.map((p, i) => <p key={i} className="mt-4 text-lg leading-8 text-muted">{p}</p>)}</section>)}
      </div>
      <aside className="h-fit bg-surface p-8 lg:sticky lg:top-24">
        <h2 className="text-xl font-semibold">Key takeaways</h2>
        <ul className="mt-5 space-y-4">{a.takeaways.map((t) => <li key={t} className="flex gap-3"><span className="mt-3 h-0.5 w-4 shrink-0 bg-accent" />{t}</li>)}</ul>
      </aside>
    </article>
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <h2 className="mb-8 text-3xl font-semibold">More insights</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {articles.filter((x) => x.slug !== id).slice(0, 3).map((x) => <Link key={x.slug} to={`/insights/${x.slug}`} className="min-h-48 bg-surface p-6 hover:bg-surface-hover"><p className="text-sm text-muted">{x.category} · {x.read} min read</p><h3 className="mt-3 text-xl font-semibold leading-snug">{x.title}</h3></Link>)}
      </div>
      <Link to="/insights" className="mt-10 inline-block font-medium">← All insights</Link>
    </section>
  </>);
}
export function Products() {
  return (<>
    <PageHeader title="Products" lead="Ready-made tools we have built, which we can set up and adapt for you." />
    <section className="mx-auto grid max-w-7xl gap-4 px-6 pb-24 md:grid-cols-3">
      {products.map(([n, c, d]) => (
        <div key={n} className="flex min-h-72 flex-col bg-surface p-6"><div className="mb-4 h-0.5 w-8 bg-accent" /><p className="text-sm text-muted">{c}</p>
          <h3 className="mt-3 text-2xl font-semibold">{n}</h3><p className="mt-3 text-muted">{d}</p>
          <Link to="/contact" className="mt-auto pt-6 text-sm font-medium">Request a demo <span className="ml-1 bg-accent px-1.5 text-white">›</span></Link></div>
      ))}
    </section>
  </>);
}
