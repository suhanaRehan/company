import { site } from "../config/site";
// Placeholder text. Have a lawyer review the final wording before launch.
const docs = {
  terms: ["Terms of Use", [
    ["Using this website", `By using this website you agree to these terms. If you do not agree, please do not use it.`],
    ["Our content", `All text, images and logos on this site belong to ${site.name} or its licensors. You may not copy them without written permission.`],
    ["Limits of liability", `We work to keep the information here accurate, but we provide it as is and are not liable for losses from using it.`],
    ["Changes", `We may update these terms. The date at the top shows the latest version.`]]],
  privacy: ["Privacy Policy", [
    ["What we collect", `Details you send us, such as your name, email and message, and basic usage data such as pages visited.`],
    ["How we use it", `To answer your enquiries, improve the website and keep it secure. We do not sell your data.`],
    ["Your rights", `You can ask to see, correct or delete your data by emailing hello@yourcompany.com.`],
    ["Sharing", `We share data only with providers who help us run the site, and when the law requires it.`]]],
  cookies: ["Cookie Policy", [
    ["What cookies are", `Small files stored on your device that help a website remember your choices.`],
    ["Cookies we use", `Essential cookies keep the site working and remember your theme. Analytics cookies, if enabled, show us which pages are useful.`],
    ["Managing cookies", `You can block or delete cookies in your browser settings. Some features may stop working if you do.`]]],
};
export default function Legal({ doc }) {
  const [title, parts] = docs[doc];
  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <div className="mb-4 h-1 w-16 bg-accent" />
      <h1 className="text-4xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm text-muted">Last updated: {new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</p>
      {parts.map(([h, t]) => <div key={h} className="mt-10"><h2 className="text-xl font-semibold">{h}</h2><p className="mt-2 text-muted">{t}</p></div>)}
    </section>
  );
}
