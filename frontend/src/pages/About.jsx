import PageHeader, { Cta } from "../components/PageHeader";
import { values, stats, steps, team } from "../config/site";
const Card = ({ t, d }) => <div className="bg-surface p-6"><div className="mb-4 h-0.5 w-8 bg-accent" /><h3 className="text-xl font-semibold">{t}</h3>{d && <p className="mt-2 text-muted">{d}</p>}</div>;
export function About() {
  return (<>
    <PageHeader title="About us" lead="We are a team of engineers, designers and AI specialists who build software and data products that businesses rely on." />
    <section className="mx-auto grid max-w-7xl gap-px bg-line px-0 md:grid-cols-3">
      {stats.map(([n, l]) => <div key={l} className="bg-bg p-8"><p className="text-5xl font-bold text-accent-text">{n}</p><p className="mt-2 text-muted">{l}</p></div>)}
    </section>
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="mb-8 text-3xl font-semibold">What we believe</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{values.map(([t, d]) => <Card key={t} t={t} d={d} />)}</div>
    </section>
    <Cta />
  </>);
}
export function Leadership() {
  return (<>
    <PageHeader title="Leadership" lead="The people who guide our work and answer for its quality." />
    <section className="mx-auto grid max-w-7xl gap-4 px-6 pb-24 sm:grid-cols-2 lg:grid-cols-4">
      {team.map(([n, r], i) => (
        <div key={i} className="bg-surface">
          <div className="flex aspect-[4/5] items-center justify-center bg-surface-hover text-6xl font-bold text-muted">{n[0]}</div>
          <div className="p-5"><h3 className="text-lg font-semibold">{n}</h3><p className="text-sm text-muted">{r}</p></div>
        </div>
      ))}
    </section>
    <Cta />
  </>);
}
export function Approach() {
  return (<>
    <PageHeader title="Our approach" lead="Four steps, repeated for every project, so you always know where things stand." />
    <section className="mx-auto max-w-7xl px-6 pb-24">
      {steps.map(([t, d], i) => (
        <div key={t} className="grid gap-4 border-t border-line py-10 md:grid-cols-[8rem_1fr_2fr]">
          <p className="text-5xl font-bold text-accent-text">{i + 1}</p><h3 className="text-2xl font-semibold">{t}</h3><p className="text-lg text-muted">{d}</p>
        </div>
      ))}
    </section>
    <Cta />
  </>);
}
