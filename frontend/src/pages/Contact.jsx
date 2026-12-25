import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { groups, contact } from "../config/site";
const field = "mt-2 w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-accent";
export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [err, setErr] = useState({}); const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    const x = {};
    if (!f.name.trim()) x.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = "Please enter a valid email.";
    if (f.message.trim().length < 10) x.message = "Please write a few words about your project.";
    setErr(x);
    if (Object.keys(x).length) return;
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) }).catch(() => null);
    if (res?.ok) setSent(true);
    else setErr({ message: "Could not send your message. Please try again." });
  };
  return (<>
    <PageHeader title="Contact us" lead="Tell us about your project. We reply within one working day." />
    <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 lg:grid-cols-[2fr_1fr]">
      {sent ? <div className="bg-surface p-10"><h2 className="text-3xl font-semibold">Thank you</h2><p className="mt-3 text-muted">We have received your message and will reply soon.</p></div> : (
        <form onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2">
          <label>Name<input className={field} value={f.name} onChange={set("name")} />{err.name && <span className="text-sm text-accent-text">{err.name}</span>}</label>
          <label>Email<input type="email" className={field} value={f.email} onChange={set("email")} />{err.email && <span className="text-sm text-accent-text">{err.email}</span>}</label>
          <label>Phone (optional)<input className={field} value={f.phone} onChange={set("phone")} /></label>
          <label>Service<select className={field} value={f.service} onChange={set("service")}><option value="" className="text-black">Not sure yet</option>{groups.flatMap((g) => g.items).map((i) => <option key={i} className="text-black">{i}</option>)}</select></label>
          <label className="sm:col-span-2">Message<textarea rows="6" className={field} value={f.message} onChange={set("message")} />{err.message && <span className="text-sm text-accent-text">{err.message}</span>}</label>
          <button className="bg-accent px-8 py-3 text-white sm:col-span-2 sm:justify-self-start">Send message</button>
        </form>)}
      <aside className="space-y-6 bg-surface p-8">
        {[["Email", contact.email], ["Phone", contact.phone], ["Address", contact.address], ["Hours", contact.hours]].map(([l, v]) => <div key={l}><p className="text-sm text-muted">{l}</p><p className="mt-1">{v}</p></div>)}
      </aside>
    </section>
  </>);
}
