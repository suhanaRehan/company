import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import FlipCard from "../components/FlipCard";
import { groups, slug, visuals, serviceDesc, offers, trends, articles, services } from "../config/site";
export function Services() {
  return (<>
    <PageHeader title="Services" lead="AI, software and everyday IT services under one roof." />
    <section className="mx-auto max-w-7xl px-6 pb-24">
      {groups.map((g, gi) => (
        <div key={g.title} className="mb-16">
          <h2 className="mb-6 text-2xl font-semibold">{g.title}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((i, k) => {
              const v = visuals[(gi * 3 + Math.floor(k / 2)) % 4], to = `/services/${slug(i)}`, img = services.find((s) => s.title === i)?.image || g.image;
              return k % 2 === (gi % 2) ? (
                <FlipCard key={i} label={g.title} title={i} blurb={serviceDesc[i]} more={`${serviceDesc[i]} ${g.blurb}`} to={to} image={img} bg={v.bg} layout={v.layout} aspect="aspect-[3/4] min-h-[26rem]" />
              ) : (
                <Link key={i} to={to} className="flex flex-col bg-surface p-8 hover:bg-surface-hover">
                  <img src={img} alt="" className="mb-6 aspect-video w-full object-cover" /><p className="text-sm text-muted">{g.title}</p>
                  <h3 className="mt-3 text-3xl font-semibold leading-snug">{i}</h3>
                  <p className="mt-4 text-lg text-muted">{serviceDesc[i]} {g.blurb}</p>
                  <ul className="mt-6 space-y-2 text-sm">{offers[g.title].slice(0, 3).map((o) => <li key={o} className="flex items-center gap-3"><span className="h-0.5 w-4 bg-accent" />{o}</li>)}</ul>
                  <span className="mt-auto pt-6 text-sm font-medium">Learn more <span className="ml-1 bg-accent px-1.5 text-white">›</span></span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  </>);
}
const cats = { "AI and Data": ["AI"], "IT Services": ["QA", "Development", "Security", "Cloud"], "Support and Consulting": ["Design", "Cloud"] };
export function ServiceDetail() {
  const { id } = useParams();
  const gi = groups.findIndex((x) => x.items.some((i) => slug(i) === id));
  if (gi < 0) return <PageHeader title="Service not found" lead="Pick a service from the Services page." />;
  const g = groups[gi], name = g.items.find((i) => slug(i) === id), k = g.items.indexOf(name);
  const v = visuals[(gi * 3 + k) % 4], s = services.find((x) => x.title === name) || {};
  const news = articles.filter((a) => (cats[g.title] || [a.category]).includes(a.category));
  return (<>
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-24 lg:grid-cols-2">
      <div>
        <div className="mb-4 h-1 w-16 bg-accent" /><p className="text-muted">{g.title}</p>
        <h1 className="mt-3 text-5xl font-semibold leading-tight md:text-7xl">{name}</h1>
        <p className="mt-6 text-2xl">{serviceDesc[name]}</p>
        <p className="mt-4 max-w-xl text-lg text-muted">{s.details || g.desc}</p>
      </div>
      <img src={s.image || g.image} alt="" className="aspect-[4/5] w-full object-cover" />
    </section>
    <section className="mx-auto grid max-w-7xl gap-4 px-6 pb-20 lg:grid-cols-2">
      <div className="bg-surface p-10 md:p-14">
        <h2 className="text-3xl font-semibold">What you get</h2>
        <ul className="mt-8 space-y-5 text-xl">{(s.points || offers[g.title]).map((o) => <li key={o} className="flex items-center gap-4"><span className="h-0.5 w-6 bg-accent" />{o}</li>)}</ul>
      </div>
      <img src={s.image2 || v.src} alt="" className="aspect-[4/3] w-full object-cover" />
    </section>
    <section className="mx-auto max-w-7xl px-6 pb-20">
      <h2 className="mb-8 text-3xl font-semibold">What is shaping {g.title}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {trends[g.title].map(([t, d]) => <div key={t} className="bg-surface p-8"><div className="mb-4 h-0.5 w-8 bg-accent" /><h3 className="text-xl font-semibold">{t}</h3><p className="mt-3 text-muted">{d}</p></div>)}
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <h2 className="mb-8 text-3xl font-semibold">Related insights</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {(news.length ? news : articles).map((a) => <Link key={a.slug} to={`/insights/${a.slug}`} className="min-h-48 bg-surface p-6 hover:bg-surface-hover"><p className="text-sm text-muted">{a.category} · {a.date}</p><h3 className="mt-3 text-xl font-semibold leading-snug">{a.title}</h3></Link>)}
      </div>
      <p className="mb-3 mt-14 text-muted">More in {g.title}</p>
      <div className="flex flex-wrap gap-3">{g.items.filter((i) => i !== name).map((i) => <Link key={i} to={`/services/${slug(i)}`} className="bg-surface px-4 py-2 hover:bg-surface-hover">{i}</Link>)}</div>
    </section>
  </>);
}
