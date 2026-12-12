import { useState } from "react";
import { Link } from "react-router-dom";
// Front shows heading; hover (or tap on phones) swaps it for more info.
export default function FlipCard({ label, title, more, to, tall, tone = "bg-surface" }) {
  const [on, setOn] = useState(false);
  return (
    <div onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)} onClick={() => setOn(!on)}
      className={`relative cursor-pointer p-6 ${tone} ${tall ? "min-h-[26rem]" : "min-h-[16rem]"}`}>
      <div className="mb-4 h-0.5 w-8 bg-accent" />
      <p className="text-sm text-muted">{label}</p>
      <div className="mt-3 transition-opacity duration-300">
        {on ? <p className="text-base text-ink">{more}</p> : <h3 className="text-2xl font-semibold leading-snug">{title}</h3>}
      </div>
      <Link to={to} onClick={(e) => e.stopPropagation()} className="absolute bottom-6 left-6 text-sm font-medium">
        {on ? "Expand" : "Learn more"} <span className="ml-1 bg-accent px-1.5 text-white">›</span>
      </Link>
    </div>
  );
}
