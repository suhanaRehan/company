import * as site from "./site";

// Replace the built-in content with the CMS content before the app renders.
// If the API is off, the text in site.js is shown.
export async function loadContent() {
  try {
    const res = await fetch("/api/content", { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return;
    for (const [key, value] of Object.entries(await res.json())) {
      const target = site[key];
      if (Array.isArray(target)) target.splice(0, target.length, ...value);
      else if (target) {
        Object.keys(target).forEach((k) => delete target[k]);
        Object.assign(target, value);
      }
    }
    // Menu and cards are built from the list of services
    Object.keys(site.serviceDesc).forEach((k) => delete site.serviceDesc[k]);
    site.services.forEach((s) => { site.serviceDesc[s.title] = s.description; });
    site.groups.forEach((g) => { g.items = site.services.filter((s) => s.category === g.title).map((s) => s.title); });
  } catch { /* keep defaults */ }
}
