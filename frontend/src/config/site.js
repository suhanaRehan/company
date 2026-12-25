// All editable content lives here. The CMS/API will replace this file later.
export const site = {
  logo: "",
  name: "Your Company",
  tagline: "Building what's next",
  intro: "AI and IT services for teams that need software, data and security that work.",
};
export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const groups = [
  { title: "AI and Data", image: "/images/ai-and-data.jpg", bg: "#9a9b9d", layout: "full", desc: "We help you turn data into decisions and put AI to work on everyday tasks. From chatbots and assistants to forecasting and computer vision, we build on your own data, test with your team, and keep it running after launch.", blurb: "Put AI to work on your data, customers and operations.",
    items: ["Generative AI", "AI Chatbots and Assistants", "Machine Learning and Analytics", "Computer Vision", "Data Engineering", "AI Consulting and Strategy"] },
  { title: "IT Services", image: "/images/it-services.jpg", bg: "#afa09b", layout: "half", desc: "We design, build and test the software your business runs on. Our team delivers web and mobile apps, cloud setups and secure systems in small releases, so you see progress every week and can change direction early.", blurb: "Software, web and cloud, built and tested end to end.",
    items: ["Custom Software Development", "Web Development", "Mobile App Development", "Cloud and DevOps", "QA and Testing", "Cyber Security"] },
  { title: "Support and Consulting", image: "/images/support-consulting.jpg", bg: "#4c4443", layout: "full", desc: "We advise on your technology plans and keep your systems healthy after go-live. Consultants, designers and support engineers work as an extension of your team, with clear response times and regular reviews.", blurb: "Advice and day-to-day help to keep your technology running.",
    items: ["IT Consulting", "Digital Transformation", "Managed IT Services", "Maintenance and Support", "Staff Augmentation", "UI/UX Design"] },
];
export const stats = [["120+", "Projects delivered"], ["8", "Years in business"], ["60+", "Clients served"]];
export const steps = [["Discover", "We learn your goals, users and limits."], ["Design", "We agree scope, structure and look."], ["Build", "We deliver working software every week."], ["Test", "We check quality before every release."]];
export const nav = [
  { label: "Services", mega: true, to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Insights", to: "/insights" },
  { label: "About Us", to: "/about", children: [["Company", "/about"], ["Leadership", "/about/leadership"], ["Our Approach", "/about/approach"], ["FAQ", "/faq"]] },
  { label: "Careers", to: "/careers", children: [["Open Roles", "/careers"], ["Life at the Company", "/careers/life"]] },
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

// ---- Content for the other pages (placeholders; the CMS will replace these) ----
export const values = [
  ["Clear communication", "Plain updates, honest timelines and no surprises."],
  ["Quality first", "Testing is part of every task, not a last step."],
  ["Security by default", "We design for safe data handling from day one."],
  ["Long-term thinking", "We build things your team can run and grow for years."],
];
export const products = [
  ["Insight Hub", "Analytics", "Dashboards that turn your data into daily decisions."],
  ["Assist AI", "AI", "A chatbot and assistant trained on your own documents."],
  ["SecureScan", "Security", "Automated security checks for your web apps and APIs."],
];
export const team = [["Full Name", "Founder and CEO"], ["Full Name", "Head of Engineering"], ["Full Name", "Head of AI"], ["Full Name", "Head of Security"]];
export const roles = [
  ["Senior React Developer", "Engineering", "Warangal / Remote", "Full time"],
  [".NET Backend Engineer", "Engineering", "Warangal / Remote", "Full time"],
  ["QA Automation Engineer", "Quality", "Remote", "Full time"],
  ["AI/ML Engineer", "AI and Data", "Remote", "Full time"],
];
export const perks = [
  ["Learning budget", "Courses, books and certifications paid for."],
  ["Flexible hours", "Work when you do your best work."],
  ["Real projects", "Ship things customers actually use."],
  ["Health cover", "Cover for you and your family."],
];
export const contact = { email: "hello@yourcompany.com", phone: "+91 00000 00000", address: "Your address, Warangal, Telangana, India", hours: "Mon to Sat, 10:00 to 18:00" };

// ---- Homepage media (edit these; the CMS will control them later) ----
// hero.media.src: "/images/your-photo.jpg" or "/videos/your-video.mp4". Leave "" for the animated glow.
export const hero = { title: "Building what's next", intro: "AI and IT services for teams that need software, data and security that work.", link: ["See what we do", "/services"], media: { src: "" } };
// whyUs: background behind "Why choose us". Set image ("/images/x.jpg") and/or color ("#12264a"); fg = text colour for a plain colour.
export const whyUs = { image: "/images/why-choose-us.jpg", color: "", fg: "" };
export const visuals = [
  { src: "/images/v-ai.svg", bg: "#12264a", layout: "full" },
  { src: "/images/v-dev.svg", bg: "#c2410c", layout: "half" },
  { src: "/images/v-sec.svg", bg: "#0e3b32", layout: "full" },
  { src: "/images/v-qa.svg", bg: "#e8dfcf", layout: "half" },
];
export const featured = [
  { label: "AI", title: "Generative AI", blurb: "Assistants and automation built on your own data.", more: "We build assistants, search and automation on your own documents, with clear limits on what they can access, and test them with real users before launch.", to: "generative-ai" },
  { label: "Development", title: "Custom software", blurb: "React and .NET products built around how you work.", more: "Web and mobile software delivered in small releases you can review every week, with clean code your own team can take over.", to: "custom-software-development" },
  { label: "Security", title: "Cyber security", blurb: "Find weak points before attackers do.", more: "Security reviews, penetration testing and fixes, with a plain-language report your whole team can understand and act on.", to: "cyber-security" },
  { label: "QA", title: "QA and testing", blurb: "Ship with fewer surprises, release after release.", more: "Manual and automated testing across web, mobile and APIs, built into your release process so problems are caught early.", to: "qa-and-testing" },
];
export const stepExtras = [
  { image: "/images/steps/01-discovery.svg", bg: "#12264a", fg: "#ffffff", points: ["Goals and success measures", "Users and their problems", "Limits: budget, time, data"] },
  { image: "/images/steps/02-design.svg", bg: "#c2410c", fg: "#ffffff", points: ["Scope and priorities", "Screens and structure", "A clear plan and quote"] },
  { image: "/images/steps/03-development.svg", bg: "#0e3b32", fg: "#ffffff", points: ["Working software every week", "Reviews with your team", "Clean, documented code"] },
  { image: "/images/steps/04-testing-launch.svg", bg: "#e8dfcf", fg: "#1c1917", points: ["Manual and automated tests", "Security and speed checks", "Safe release and support"] },
];
// Short 2-line descriptions for every service
export const serviceDesc = {
  "Generative AI": "Assistants, content tools and search that use your own data safely.",
  "AI Chatbots and Assistants": "Chatbots that answer customers and staff, trained on your documents.",
  "Machine Learning and Analytics": "Forecasts and insights built from the data you already collect.",
  "Computer Vision": "Software that reads images and video to inspect, count and detect.",
  "Data Engineering": "Reliable pipelines and warehouses that keep your data clean and ready.",
  "AI Consulting and Strategy": "A clear plan for where AI pays off first in your business.",
  "Custom Software Development": "Software designed around how your business really works.",
  "Web Development": "Fast, modern websites and web apps that are easy to update.",
  "Mobile App Development": "iOS and Android apps with smooth design and solid back ends.",
  "Cloud and DevOps": "Cloud setups and automated releases that are safe and affordable.",
  "QA and Testing": "Manual and automated testing that catches problems before users do.",
  "Cyber Security": "Reviews, testing and fixes that protect your systems and data.",
  "IT Consulting": "Independent advice on technology choices, costs and priorities.",
  "Digital Transformation": "Moving paper and legacy processes to modern, connected tools.",
  "Managed IT Services": "We run your IT day to day so your team can focus on work.",
  "Maintenance and Support": "Updates, fixes and quick help after your software goes live.",
  "Staff Augmentation": "Skilled engineers who join your team for as long as you need.",
  "UI/UX Design": "Clear, attractive interfaces shaped by how your users behave.",
};
export const offers = {
  "AI and Data": ["Use cases ranked by business value", "Your data kept in your environment", "Pilots you can judge in weeks", "Monitoring after launch"],
  "IT Services": ["Fixed scope, price and timeline", "Weekly releases you can review", "Testing inside every release", "Documentation and handover"],
  "Support and Consulting": ["Named contacts and response times", "Regular reviews and reports", "Plain advice without jargon", "Flexible monthly plans"],
};
// Topic cards on service pages (placeholders; replace with sourced facts or news)
export const trends = {
  "AI and Data": [["AI moves from pilots to daily work", "Companies are shifting from experiments to tools their teams use every day."], ["Good data comes first", "Clean, well-governed data decides how useful any AI system will be."], ["Privacy and control matter", "Keeping data in your own environment is becoming a buying requirement."]],
  "IT Services": [["Smaller, faster releases", "Teams ship in small steps so mistakes are cheap and feedback is quick."], ["Testing moves earlier", "Automated checks run on every change instead of at the end."], ["Security is built in", "Secure design is now part of normal development, not an extra."]],
  "Support and Consulting": [["Fewer tools, better used", "Businesses are cutting overlap and getting more from what they own."], ["Systems need steady care", "Regular updates and monitoring prevent most outages."], ["Flexible teams", "Companies mix in-house staff with specialists as needs change."]],
};

// Insight articles (placeholder copy; the CMS will manage these)
export const articles = [
  { slug: "ai-on-your-own-data", category: "AI", date: "10 Dec 2026", read: 5, author: "Editorial team", title: "How to use AI on your own data without leaking it",
    excerpt: "A practical way to build an assistant that knows your documents while keeping them under your control.",
    takeaways: ["Start with one use case and one data source", "Keep data inside your own environment", "Test with real users before widening access"],
    sections: [["Why the worry is fair", ["Many teams want an assistant that answers questions from their own documents, but they worry about where that data goes.", "The concern is reasonable. Anything sent to an outside service becomes part of your risk, so decide the rules before you write any code."]],
      ["Start small", ["Pick one use case, such as answering staff questions about HR policies. Choose one data source and list who may see it.", "A small start gives you a result in weeks and shows where the real problems are."]],
      ["Keep control of the data", ["Store documents in your own cloud account or servers. Give the assistant access only to what the asking person is allowed to read.", "Keep a log of questions and answers so you can review mistakes and show who saw what."]],
      ["Test before you widen it", ["Let a small group use it for a few weeks. Collect wrong answers, fix the source documents and adjust the instructions.", "Only then open it to more teams."]]] },
  { slug: "testing-before-launch", category: "QA", date: "28 Nov 2026", read: 4, author: "Editorial team", title: "Five tests to run before every launch",
    excerpt: "A short checklist that catches most problems before your customers do.",
    takeaways: ["Test the main user journey first", "Check phones and slow connections", "Automate the checks you repeat"],
    sections: [["Why a checklist helps", ["Most launch problems come from the same few places. A written checklist stops teams skipping them when a deadline is close."]],
      ["The five tests", ["First, walk through the main journey as a new user, such as signing up or placing an order. Second, try every form with good, empty and wrong input. Third, read every error message and check it makes sense.", "Fourth, open the site on a phone and on a slow connection. Fifth, check that old data and logins still work after the update."]],
      ["Automate what repeats", ["Any test you run before every release should become an automated test. Start with the main journey, then add the ones that failed before.", "Automated checks run in minutes and never get tired."]]] },
  { slug: "choosing-a-tech-stack", category: "Development", date: "15 Nov 2026", read: 5, author: "Editorial team", title: "Choosing React and .NET for a business website",
    excerpt: "Why this pairing suits sites with an admin area, user accounts and integrations.",
    takeaways: ["React gives fast, modern screens", ".NET gives a stable, secure back end", "Pick what your team can maintain"],
    sections: [["What each part does", ["React builds the screens people see and keeps them quick and smooth. .NET runs the back end: logins, data, emails and the rules of your business."]],
      ["When the pairing fits", ["It suits sites that need an admin panel, user accounts, forms that save data or links to other systems. A simple brochure site may not need it.", "Both are widely used, so finding developers later is easy."]],
      ["Think about the long run", ["Choose tools your team or a future hire can maintain. A clean structure and good documentation matter more than any single technology.", "Plan hosting early, because it decides which versions you can use."]]] },
  { slug: "security-basics-small-teams", category: "Security", date: "2 Nov 2026", read: 4, author: "Editorial team", title: "Security basics every small team can afford",
    excerpt: "Five habits that block most everyday attacks without a big budget.",
    takeaways: ["Use unique passwords and two-step login", "Keep software updated", "Back up and test the restore"],
    sections: [["Start with the basics", ["Most attacks use weak passwords, old software or a convincing email. Fixing these three covers a large share of everyday risk."]],
      ["Five habits", ["Use a password manager and turn on two-step login everywhere. Install updates for systems and plugins soon after release. Limit who has admin access.", "Back up important data and practise restoring it. Teach staff how to spot suspicious emails."]],
      ["When to call an expert", ["A security review or penetration test is worth it before you launch a public system or handle payments.", "A short report with clear fixes is more useful than a long one."]]] },
  { slug: "moving-to-the-cloud-safely", category: "Cloud", date: "20 Oct 2026", read: 5, author: "Editorial team", title: "Moving to the cloud without surprises",
    excerpt: "How to plan costs, access and backups before you migrate.",
    takeaways: ["Move one system at a time", "Set cost alerts from day one", "Plan backups and access rules"],
    sections: [["Plan before you move", ["List what you run today, who uses it and what depends on it. This map shows what can move first and what must stay together."]],
      ["Control the cost", ["Cloud bills grow quietly. Set a monthly budget, turn on cost alerts and review unused resources every month.", "Choose sizes based on real usage, not guesses."]],
      ["Keep it safe", ["Give each person only the access they need. Turn on backups and test a restore. Write down who to call if something fails."]]] },
  { slug: "designing-for-real-users", category: "Design", date: "5 Oct 2026", read: 4, author: "Editorial team", title: "Designing for real users, not the meeting room",
    excerpt: "Simple ways to check that people can actually use what you built.",
    takeaways: ["Watch five real users", "Fix the biggest confusion first", "Keep screens simple and consistent"],
    sections: [["Opinions are not evidence", ["Teams often judge a design by what looks good in a meeting. Real users care about whether they can finish their task."]],
      ["Test with a few people", ["Ask five people to complete a typical task while you watch quietly. Note where they hesitate or click the wrong thing.", "Patterns appear quickly, even in a small group."]],
      ["Fix and repeat", ["Fix the biggest problem first, then test again. Keep layouts, wording and buttons consistent so people learn once and use it everywhere."]]] },
];

// Edited from the CMS
export const services = [
  {
    "title": "Generative AI",
    "category": "AI and Data",
    "description": "Assistants, content tools and search that use your own data safely.",
    "details": "We help you turn data into decisions and put AI to work on everyday tasks. From chatbots and assistants to forecasting and computer vision, we build on your own data, test with your team, and keep it running after launch.",
    "image": "/images/services/generative-ai.jpg",
    "image2": "/images/services/generative-ai-2.svg",
    "points": [
      "Use cases ranked by business value",
      "Your data kept in your environment",
      "Pilots you can judge in weeks",
      "Monitoring after launch"
    ]
  },
  {
    "title": "AI Chatbots and Assistants",
    "category": "AI and Data",
    "description": "Chatbots that answer customers and staff, trained on your documents.",
    "details": "We help you turn data into decisions and put AI to work on everyday tasks. From chatbots and assistants to forecasting and computer vision, we build on your own data, test with your team, and keep it running after launch.",
    "image": "/images/services/ai-chatbots-and-assistants.jpg",
    "image2": "/images/services/ai-chatbots-and-assistants-2.svg",
    "points": [
      "Use cases ranked by business value",
      "Your data kept in your environment",
      "Pilots you can judge in weeks",
      "Monitoring after launch"
    ]
  },
  {
    "title": "Machine Learning and Analytics",
    "category": "AI and Data",
    "description": "Forecasts and insights built from the data you already collect.",
    "details": "We help you turn data into decisions and put AI to work on everyday tasks. From chatbots and assistants to forecasting and computer vision, we build on your own data, test with your team, and keep it running after launch.",
    "image": "/images/services/machine-learning-and-analytics.jpg",
    "image2": "/images/services/machine-learning-and-analytics-2.svg",
    "points": [
      "Use cases ranked by business value",
      "Your data kept in your environment",
      "Pilots you can judge in weeks",
      "Monitoring after launch"
    ]
  },
  {
    "title": "Computer Vision",
    "category": "AI and Data",
    "description": "Software that reads images and video to inspect, count and detect.",
    "details": "We help you turn data into decisions and put AI to work on everyday tasks. From chatbots and assistants to forecasting and computer vision, we build on your own data, test with your team, and keep it running after launch.",
    "image": "/images/services/computer-vision.jpg",
    "image2": "/images/services/computer-vision-2.svg",
    "points": [
      "Use cases ranked by business value",
      "Your data kept in your environment",
      "Pilots you can judge in weeks",
      "Monitoring after launch"
    ]
  },
  {
    "title": "Data Engineering",
    "category": "AI and Data",
    "description": "Reliable pipelines and warehouses that keep your data clean and ready.",
    "details": "We help you turn data into decisions and put AI to work on everyday tasks. From chatbots and assistants to forecasting and computer vision, we build on your own data, test with your team, and keep it running after launch.",
    "image": "/images/services/data-engineering.jpg",
    "image2": "/images/services/data-engineering-2.svg",
    "points": [
      "Use cases ranked by business value",
      "Your data kept in your environment",
      "Pilots you can judge in weeks",
      "Monitoring after launch"
    ]
  },
  {
    "title": "AI Consulting and Strategy",
    "category": "AI and Data",
    "description": "A clear plan for where AI pays off first in your business.",
    "details": "We help you turn data into decisions and put AI to work on everyday tasks. From chatbots and assistants to forecasting and computer vision, we build on your own data, test with your team, and keep it running after launch.",
    "image": "/images/services/ai-consulting-and-strategy.jpg",
    "image2": "/images/services/ai-consulting-and-strategy-2.svg",
    "points": [
      "Use cases ranked by business value",
      "Your data kept in your environment",
      "Pilots you can judge in weeks",
      "Monitoring after launch"
    ]
  },
  {
    "title": "Custom Software Development",
    "category": "IT Services",
    "description": "Software designed around how your business really works.",
    "details": "We design, build and test the software your business runs on. Our team delivers web and mobile apps, cloud setups and secure systems in small releases, so you see progress every week and can change direction early.",
    "image": "/images/services/custom-software-development.jpg",
    "image2": "/images/services/custom-software-development-2.svg",
    "points": [
      "Fixed scope, price and timeline",
      "Weekly releases you can review",
      "Testing inside every release",
      "Documentation and handover"
    ]
  },
  {
    "title": "Web Development",
    "category": "IT Services",
    "description": "Fast, modern websites and web apps that are easy to update.",
    "details": "We design, build and test the software your business runs on. Our team delivers web and mobile apps, cloud setups and secure systems in small releases, so you see progress every week and can change direction early.",
    "image": "/images/services/web-development.jpg",
    "image2": "/images/services/web-development-2.svg",
    "points": [
      "Fixed scope, price and timeline",
      "Weekly releases you can review",
      "Testing inside every release",
      "Documentation and handover"
    ]
  },
  {
    "title": "Mobile App Development",
    "category": "IT Services",
    "description": "iOS and Android apps with smooth design and solid back ends.",
    "details": "We design, build and test the software your business runs on. Our team delivers web and mobile apps, cloud setups and secure systems in small releases, so you see progress every week and can change direction early.",
    "image": "/images/services/mobile-app-development.jpg",
    "image2": "/images/services/mobile-app-development-2.svg",
    "points": [
      "Fixed scope, price and timeline",
      "Weekly releases you can review",
      "Testing inside every release",
      "Documentation and handover"
    ]
  },
  {
    "title": "Cloud and DevOps",
    "category": "IT Services",
    "description": "Cloud setups and automated releases that are safe and affordable.",
    "details": "We design, build and test the software your business runs on. Our team delivers web and mobile apps, cloud setups and secure systems in small releases, so you see progress every week and can change direction early.",
    "image": "/images/services/cloud-and-devops.jpg",
    "image2": "/images/services/cloud-and-devops-2.svg",
    "points": [
      "Fixed scope, price and timeline",
      "Weekly releases you can review",
      "Testing inside every release",
      "Documentation and handover"
    ]
  },
  {
    "title": "QA and Testing",
    "category": "IT Services",
    "description": "Manual and automated testing that catches problems before users do.",
    "details": "We design, build and test the software your business runs on. Our team delivers web and mobile apps, cloud setups and secure systems in small releases, so you see progress every week and can change direction early.",
    "image": "/images/services/qa-and-testing.jpg",
    "image2": "/images/services/qa-and-testing-2.svg",
    "points": [
      "Fixed scope, price and timeline",
      "Weekly releases you can review",
      "Testing inside every release",
      "Documentation and handover"
    ]
  },
  {
    "title": "Cyber Security",
    "category": "IT Services",
    "description": "Reviews, testing and fixes that protect your systems and data.",
    "details": "We design, build and test the software your business runs on. Our team delivers web and mobile apps, cloud setups and secure systems in small releases, so you see progress every week and can change direction early.",
    "image": "/images/services/cyber-security.jpg",
    "image2": "/images/services/cyber-security-2.svg",
    "points": [
      "Fixed scope, price and timeline",
      "Weekly releases you can review",
      "Testing inside every release",
      "Documentation and handover"
    ]
  },
  {
    "title": "IT Consulting",
    "category": "Support and Consulting",
    "description": "Independent advice on technology choices, costs and priorities.",
    "details": "We advise on your technology plans and keep your systems healthy after go-live. Consultants, designers and support engineers work as an extension of your team, with clear response times and regular reviews.",
    "image": "/images/services/it-consulting.jpg",
    "image2": "/images/services/it-consulting-2.svg",
    "points": [
      "Named contacts and response times",
      "Regular reviews and reports",
      "Plain advice without jargon",
      "Flexible monthly plans"
    ]
  },
  {
    "title": "Digital Transformation",
    "category": "Support and Consulting",
    "description": "Moving paper and legacy processes to modern, connected tools.",
    "details": "We advise on your technology plans and keep your systems healthy after go-live. Consultants, designers and support engineers work as an extension of your team, with clear response times and regular reviews.",
    "image": "/images/services/digital-transformation.jpg",
    "image2": "/images/services/digital-transformation-2.svg",
    "points": [
      "Named contacts and response times",
      "Regular reviews and reports",
      "Plain advice without jargon",
      "Flexible monthly plans"
    ]
  },
  {
    "title": "Managed IT Services",
    "category": "Support and Consulting",
    "description": "We run your IT day to day so your team can focus on work.",
    "details": "We advise on your technology plans and keep your systems healthy after go-live. Consultants, designers and support engineers work as an extension of your team, with clear response times and regular reviews.",
    "image": "/images/services/managed-it-services.jpg",
    "image2": "/images/services/managed-it-services-2.svg",
    "points": [
      "Named contacts and response times",
      "Regular reviews and reports",
      "Plain advice without jargon",
      "Flexible monthly plans"
    ]
  },
  {
    "title": "Maintenance and Support",
    "category": "Support and Consulting",
    "description": "Updates, fixes and quick help after your software goes live.",
    "details": "We advise on your technology plans and keep your systems healthy after go-live. Consultants, designers and support engineers work as an extension of your team, with clear response times and regular reviews.",
    "image": "/images/services/maintenance-and-support.jpg",
    "image2": "/images/services/maintenance-and-support-2.svg",
    "points": [
      "Named contacts and response times",
      "Regular reviews and reports",
      "Plain advice without jargon",
      "Flexible monthly plans"
    ]
  },
  {
    "title": "Staff Augmentation",
    "category": "Support and Consulting",
    "description": "Skilled engineers who join your team for as long as you need.",
    "details": "We advise on your technology plans and keep your systems healthy after go-live. Consultants, designers and support engineers work as an extension of your team, with clear response times and regular reviews.",
    "image": "/images/services/staff-augmentation.jpg",
    "image2": "/images/services/staff-augmentation-2.svg",
    "points": [
      "Named contacts and response times",
      "Regular reviews and reports",
      "Plain advice without jargon",
      "Flexible monthly plans"
    ]
  },
  {
    "title": "UI/UX Design",
    "category": "Support and Consulting",
    "description": "Clear, attractive interfaces shaped by how your users behave.",
    "details": "We advise on your technology plans and keep your systems healthy after go-live. Consultants, designers and support engineers work as an extension of your team, with clear response times and regular reviews.",
    "image": "/images/services/ui-ux-design.jpg",
    "image2": "/images/services/ui-ux-design-2.svg",
    "points": [
      "Named contacts and response times",
      "Regular reviews and reports",
      "Plain advice without jargon",
      "Flexible monthly plans"
    ]
  }
];

// Edited from the CMS
export const jobs = [
  {
    "title": "Senior React Developer",
    "department": "Engineering",
    "location": "Warangal / Remote",
    "type": "Full time",
    "salary": "To be discussed",
    "description": "Describe this role here.",
    "responsibilities": [
      "Add a responsibility"
    ],
    "requirements": [
      "Add a requirement"
    ]
  },
  {
    "title": ".NET Backend Engineer",
    "department": "Engineering",
    "location": "Warangal / Remote",
    "type": "Full time",
    "salary": "To be discussed",
    "description": "Describe this role here.",
    "responsibilities": [
      "Add a responsibility"
    ],
    "requirements": [
      "Add a requirement"
    ]
  },
  {
    "title": "QA Automation Engineer",
    "department": "Quality",
    "location": "Remote",
    "type": "Full time",
    "salary": "To be discussed",
    "description": "Describe this role here.",
    "responsibilities": [
      "Add a responsibility"
    ],
    "requirements": [
      "Add a requirement"
    ]
  },
  {
    "title": "AI/ML Engineer",
    "department": "AI and Data",
    "location": "Remote",
    "type": "Full time",
    "salary": "To be discussed",
    "description": "Describe this role here.",
    "responsibilities": [
      "Add a responsibility"
    ],
    "requirements": [
      "Add a requirement"
    ]
  }
];
