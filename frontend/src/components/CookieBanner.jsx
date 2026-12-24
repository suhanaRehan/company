import { useState } from "react";
import { Link } from "react-router-dom";
const KEY = "cookie-choice";
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
export default function CookieBanner() {
  const [show, setShow] = useState(!read());
  const choose = (v) => { try { localStorage.setItem(KEY, v); } catch {} setShow(false); };
  if (!show) return null;
  return (
    <div role="dialog" aria-label="Cookie notice" className="fixed inset-x-0 bottom-0 z-[70] bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 text-sm md:flex-row md:items-center md:justify-between">
        <p className="max-w-3xl text-muted">We use cookies to keep the site working and to understand how it is used. Read our <Link to="/cookies" className="text-ink underline">Cookie Policy</Link>.</p>
        <div className="flex gap-3">
          <button onClick={() => choose("rejected")} className="border border-line px-5 py-2 hover:bg-surface-hover">Reject all</button>
          <button onClick={() => choose("accepted")} className="bg-accent px-5 py-2 text-white">Accept all</button>
        </div>
      </div>
    </div>
  );
}
