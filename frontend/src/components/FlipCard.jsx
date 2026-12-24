import { useState } from "react";
import { Link } from "react-router-dom";
const lum = (h) => { const n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
// Poster card (image prop given, even ""): bg should be the image's own edge colour so they blend.
//  layout "full": image fills the card, hover slides it DOWN and the info shows on the card colour.
//  layout "half": image fills the bottom half, hover slides it to the SIDE.
// Title stays on top of the image. Without an image prop, the heading itself swaps to the description.
export default function FlipCard({ label, title, more, items = [], to, image, bg = "#1a1a1a", fg, layout = "full", blurb, aspect = "aspect-[2/3] min-h-[34rem]", tall, tone = "bg-surface" }) {
  const [on, setOn] = useState(false);
  const arrow = <span className="ml-1 bg-accent px-1.5 text-white">›</span>;
  if (image === undefined)
    return (
      <div onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)} onClick={() => setOn(!on)}
        className={`relative flex cursor-pointer flex-col p-6 ${tone} ${tall ? "min-h-[28rem]" : "min-h-[16rem]"}`}>
        <div className="mb-4 h-0.5 w-8 bg-accent" />
        <p className="text-sm text-muted">{label}</p>
        <div className="mt-3">{on ? <p>{more}</p> : <h3 className="text-2xl font-semibold leading-snug">{title}</h3>}</div>
        <Link to={to} onClick={(e) => e.stopPropagation()} className="absolute bottom-6 left-6 text-sm font-medium">{on ? "Expand" : "Learn more"} {arrow}</Link>
      </div>
    );
  const text = fg || (lum(bg) > 0.6 ? "#0a0a0a" : "#ffffff");
  const full = layout === "full";
  const fade = full ? `linear-gradient(to bottom, ${bg} 0%, ${bg}99 16%, transparent 45%)` : `linear-gradient(to bottom, ${bg} 0%, transparent 35%)`;
  const away = on ? (full ? "translate-y-full" : "translate-x-full") : "translate-0";
  return (
    <div onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)} onFocus={() => setOn(true)} onBlur={() => setOn(false)} onClick={() => setOn(!on)}
      style={{ background: bg, color: text }} className={`relative ${aspect} cursor-pointer overflow-hidden`}>
      <div className={`absolute inset-x-0 bottom-0 transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${full ? "top-0" : "top-1/2"} ${away}`}>
        {image ? <img src={image} alt="" className="h-full w-full object-cover" />
          : <div className="h-full w-full" style={{ backgroundImage: `repeating-linear-gradient(135deg, transparent 0 14px, ${text}22 14px 15px)` }} />}
        <div className="absolute inset-0" style={{ background: fade }} />
      </div>
      <div className="relative z-10 flex h-full flex-col p-6">
        <p className="text-sm opacity-80">{label}</p>
        <h3 className="mt-3 text-2xl font-semibold leading-snug">{title}</h3>
        {blurb && <p className={`mt-3 line-clamp-2 max-w-sm text-sm opacity-90 ${on ? "hidden" : ""}`}>{blurb}</p>}
        <div className={`mt-5 transition-opacity duration-500 ${on ? "opacity-100 delay-200" : "opacity-0"}`}>
          <p className="text-sm leading-6 opacity-90">{more}</p>
          <ul className="mt-4 space-y-1.5 text-sm">
            {items.map((i) => <li key={i} className="flex items-center gap-3"><span className="h-0.5 w-4 bg-accent" />{i}</li>)}
          </ul>
        </div>
        <Link to={to} onClick={(e) => e.stopPropagation()} className={`mt-auto text-sm font-medium transition-opacity duration-500 ${on ? "opacity-100 delay-200" : "opacity-0"}`}>Expand {arrow}</Link>
      </div>
    </div>
  );
}
