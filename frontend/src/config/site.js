// All editable content lives here. The CMS/API will replace this file later.
export const site = {
  name: "Your Company",
  tagline: "Building what's next",
  intro: "AI and IT services for teams that need software, data and security that work.",
};
export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const groups = [
  { title: "AI and Data", blurb: "Put AI to work on your data, customers and operations.",
    items: ["Generative AI", "AI Chatbots and Assistants", "Machine Learning and Analytics", "Computer Vision", "Data Engineering", "AI Consulting and Strategy"] },
  { title: "IT Services", blurb: "Software, web and cloud, built and tested end to end.",
    items: ["Custom Software Development", "Web Development", "Mobile App Development", "Cloud and DevOps", "QA and Testing", "Cyber Security"] },
  { title: "Support and Consulting", blurb: "Advice and day-to-day help to keep your technology running.",
    items: ["IT Consulting", "Digital Transformation", "Managed IT Services", "Maintenance and Support", "Staff Augmentation", "UI/UX Design"] },
];
export const featured = [
  { label: "AI", title: "Use generative AI to speed up how your teams work", more: "We build assistants, search and automation on top of your own data, with clear limits on what they can access.", to: "generative-ai" },
  { label: "Development", title: "Software built around how your business runs", more: "React front ends and .NET back ends, delivered in small releases you can review every week.", to: "custom-software-development" },
  { label: "Security", title: "Find weak points before attackers do", more: "Security reviews, penetration testing and fixes, with a plain-language report for your team.", to: "cyber-security" },
  { label: "QA", title: "Ship with fewer surprises", more: "Manual and automated testing across web, mobile and APIs, built into your release process.", to: "qa-and-testing" },
];
export const stats = [["120+", "Projects delivered"], ["8", "Years in business"], ["60+", "Clients served"]];
export const steps = [["Discover", "We learn your goals, users and limits."], ["Design", "We agree scope, structure and look."], ["Build", "We deliver working software every week."], ["Test", "We check quality before every release."]];
export const nav = [
  { label: "Services", mega: true, to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Insights", to: "/insights" },
  { label: "About Us", to: "/about", children: [["Company", "/about"], ["Leadership", "/about"], ["Our Approach", "/about"], ["FAQ", "/faq"]] },
  { label: "Careers", to: "/careers", children: [["Open Roles", "/careers"], ["Life at the Company", "/careers"]] },
  { label: "Contact", to: "/contact" },
];
export const faqs = [
  ["General", "What does the company do?", "We build AI, software and IT services for businesses, from first idea to ongoing support."],
  ["General", "Which industries do you work with?", "We work across industries. Our process is the same: understand your users, then build and test."],
  ["AI and Data", "Can you build AI on our private data?", "Yes. We design the system so your data stays in your environment and access is controlled."],
  ["AI and Data", "Do we need a lot of data to start?", "No. We start with a small pilot and grow it once it shows results."],
  ["IT Services", "Which technologies do you use?", "Mainly React, .NET, SQL databases and cloud platforms. We choose what fits your project."],
  ["IT Services", "Do you test what you build?", "Yes. QA is part of every project, not a last step."],
  ["Pricing and Process", "How is pricing decided?", "After a short discovery call we give a fixed quote or a monthly rate, whichever suits the work."],
  ["Pricing and Process", "How long does a project take?", "Small projects take weeks. Larger ones are split into monthly releases."],
  ["Support", "Do you support projects after launch?", "Yes. We offer maintenance plans with agreed response times."],
];
