export interface Screen {
  src: string;
  alt: string;
  /** height / width */
  ratio: number;
}

export interface Detail {
  src: string;
  alt: string;
  title: string;
  body: string;
}

export interface ProjectMedia {
  accent: string;
  desktop?: Screen[];
  phones?: Screen[];
}

const desktop = (name: string, alt: string, ratio = 0.625): Screen => ({ src: `/images/screens/${name}.webp`, alt, ratio });
const phone = (name: string, alt: string): Screen => ({ src: `/images/screens/${name}.webp`, alt, ratio: 844 / 390 });

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  hook: { metric: string; statement: string };
  tags: string[];
  media: ProjectMedia;
  year: string;
  role: string;
  timeline: string;
  team: string[];
  problem: { context: string; insight: string; baseline: string };
  discovery: { research: string; keyInsights: string[] };
  solution: { approach: string; architecture: string[] };
  design: { direction: string; iterations: { title: string; rationale: string }[] };
  implementation: { specs: string; constraints: string };
  outcomes: {
    metrics: { label: string; before: string; after: string; delta: string }[];
    impact: string;
  };
  gallery?: { src: string; caption: string; title: string; body: string }[];
  details?: Detail[];
  featured: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "aurora",
    slug: "aurora",
    title: "Aurora Design System",
    subtitle: "The design system I founded and lead at Banrural, used by five business areas",
    hook: { metric: "150+ Components", statement: "Banrural had no design system when I joined. I started Aurora in 2025. Today five business areas design with the same 150+ components and semantic tokens." },
    tags: ["Design Systems", "Design Leadership", "Design Ops"],
    media: { accent: "#f28a05", desktop: [desktop("aurora-cover", "Aurora Core, the Banrural design system")] },
    year: "2025 – Present",
    role: "Founder and Lead",
    timeline: "Ongoing since 2025",
    team: ["Personal Banking (Web/Mobile)", "Digital Channels", "Internal Products", "Marketing", "External Vendors"],
    problem: {
      context: "Each area drew its own buttons, forms and colors. There was no library to inherit and no shared tokens. Aurora began as my own initiative, not as an assigned project.",
      insight: "A style guide would not change how teams work. I had to prove the system in one area first, then let the results bring in the next.",
      baseline: "0 shared components · 5 areas designing separately · no shared tokens",
    },
    discovery: {
      research: "I audited the interface patterns of all five areas, including the work that external vendors deliver.",
      keyInsights: [
        "Every area was rebuilding the same core components, each with small differences",
        "Developers needed tokens they could use directly, not a PDF of rules",
        "A system without an owner goes back to inconsistency, so maintenance had to be part of the plan",
      ],
    },
    solution: {
      approach: "One central library built on semantic tokens. Teams use it instead of copying it, and I maintain it as a product.",
      architecture: [
        "Personal Banking: web and mobile share one set of components and tokens",
        "Digital Channels: a token change reaches every channel from one source",
        "Internal Products: employee tools follow the same standards as customer products",
        "Marketing: campaigns start from approved components",
        "External Vendors: agencies build with documented components, so their work arrives on brand",
      ],
    },
    design: {
      direction: "Consistency that holds when I am not in the room.",
      iterations: [
        { title: "V1: Shared Figma library", rationale: "Components only. Teams still made their own color and spacing decisions, and the differences came back." },
        { title: "V2: Semantic tokens first (Final)", rationale: "Color, spacing, type and elevation are named by purpose. A component inherits the decision instead of repeating it." },
      ],
    },
    implementation: {
      specs: "150+ documented components. Accessibility follows WCAG 2.1. I refine the library with Claude Code, and I built a Figma plugin that drafts pattern documentation in one fixed structure.",
      constraints: "Each area has its own release calendar and its own tolerance for change. Adoption is opt-in: teams upgrade on their schedule, with no forced cutover.",
    },
    outcomes: {
      metrics: [
        { label: "Business Areas", before: "0", after: "5", delta: "↑5" },
        { label: "Component Library", before: "None", after: "150+ components", delta: "New" },
        { label: "Tokens", before: "One set per team", after: "Semantic, shared", delta: "Unified" },
      ],
      impact: "Aurora is now the starting point for new features in five areas. Design reviews discuss the user problem, because the button is already decided.",
    },
    featured: true,
  },
  {
    id: "safeguard-pay",
    slug: "safeguard-pay",
    title: "Safeguard Pay",
    subtitle: "A payroll service that moved from a buried page to its own site",
    hook: { metric: "+35% Leads", statement: "Safeguard Pay was four clicks deep in a corporate site. We gave it its own site. In 16 weeks, conversion went from 2.1% to 5.8% and bounce rate fell by half." },
    tags: ["Product Strategy", "UX Research", "Conversion"],
    media: { accent: "#6a1be0", desktop: [desktop("safeguard-desktop", "Safeguard Pay website", 3177 / 1600)] },
    year: "2024",
    role: "UX/UI Lead Consultant",
    timeline: "16 weeks, discovery to launch",
    team: ["2 Developers", "1 Product Manager", "1 Copywriter", "3 Stakeholders"],
    problem: {
      context: "The service had an 89% renewal rate, so customers valued it. But it shared a crowded site with 12 other services, and it converted at 2.1% against an industry average of 5–7%.",
      insight: "73% of users could not find the service in under four clicks. The product worked. The path to it did not.",
      baseline: "2.1% conversion · 68% bounce rate · 45% of support tickets asked how to sign up",
    },
    discovery: {
      research: "5 stakeholder interviews, 8 customer and prospect interviews, 2 months of Analytics and Hotjar data, and a review of 5 competitors.",
      keyInsights: [
        "Prospects kept saying the same thing: \"I didn't know this existed\"",
        "People needed 3–4 minutes to understand the offer",
        "58% of traffic was mobile, with twice the bounce rate and no mobile design",
        "Competitors with a dedicated site converted three times better",
      ],
    },
    solution: {
      approach: "A dedicated site with one job per section: explain the offer, prove it is safe, and make contact easy.",
      architecture: [
        "Its own site, with no other services competing for attention",
        "A first screen that explains the value in under 10 seconds",
        "Proof before the ask: security first, then customers",
        "A form cut from 12 fields to 5, with inline validation",
        "Mobile layout first, then desktop",
      ],
    },
    design: {
      direction: "High trust, low effort. More space, fewer words, one action per section.",
      iterations: [
        { title: "V1: Feature list", rationale: "It repeated the overload of the corporate site. Rejected." },
        { title: "V2: Benefits first", rationale: "Clearer, but the call to action came too late and people left before it." },
        { title: "V3: Proof and action together (Final)", rationale: "Trust signals and calls to action appear at each step of the page. The winning first screen got 23% more clicks in an A/B test." },
      ],
    },
    implementation: {
      specs: "5 rounds of usability testing with 15 participants, and card sorting with 12. Navigation went from 4 levels to 2. WCAG 2.1 AA.",
      constraints: "The backend required a fixed set of form fields. We mapped the short form to that structure behind the interface, so users never saw it.",
    },
    outcomes: {
      metrics: [
        { label: "Conversion Rate", before: "2.1%", after: "5.8%", delta: "↑175%" },
        { label: "Bounce Rate", before: "68%", after: "33%", delta: "↓52%" },
        { label: "Qualified Leads", before: "Baseline", after: "+35%", delta: "↑35%" },
        { label: "Task Completion", before: "Baseline", after: "+40%", delta: "↑40%" },
        { label: "Support Tickets", before: "Baseline", after: "-20%", delta: "↓20%" },
        { label: "Time on Page", before: "Baseline", after: "+45%", delta: "↑45%" },
      ],
      impact: "Prospects arrived at the first sales call already informed, and sales cycles got shorter.",
    },
    details: [
      { src: "/images/details/safeguard-1.webp", alt: "Payroll table with five steps and three countries", title: "The product, before the promise", body: "The first screen shows a real payroll run. Visitors see what they would use, not a stock illustration." },
      { src: "/images/details/safeguard-2.webp", alt: "Payroll status for Belgium, Armenia and South Africa", title: "Status by country", body: "One card per country: scheduled or in progress. The main idea, one system for many countries, reads at a glance." },
      { src: "/images/details/safeguard-3.webp", alt: "Service cards with an icon and a short title", title: "One idea per card", body: "Each benefit has an icon and three words. Visitors scan first and read later." },
    ],
    featured: true,
  },
  {
    id: "guro-box",
    slug: "guro-box",
    title: "GURO Box",
    subtitle: "The athlete app, admin panel and website of the CrossFit gym I run",
    hook: { metric: "-70% Admin Time", statement: "GURO Box is my gym and my product. I designed its athlete app, admin panel and website in 8 weeks, and I still improve them with the people who train there." },
    tags: ["0→1 Product", "Mobile App", "Design + Code"],
    media: { accent: "#cfe832", desktop: [desktop("guro-panel", "GURO Box admin dashboard with members, workout of the day and recent scores"), desktop("guro-athletes", "GURO Box member list sorted by last visit"), desktop("guro-desktop", "GURO Box landing page")], phones: [phone("guro-app-home", "GURO Box athlete app home"), phone("guro-app-wod", "Workout of the day in the athlete app"), phone("guro-app-rank", "Leaderboard in the athlete app")] },
    year: "2024 – Present",
    role: "Product Designer and Owner",
    timeline: "8 weeks to launch, then continuous",
    team: ["2 Developers", "1 CrossFit Coach", "1 Gym Owner"],
    problem: {
      context: "The gym ran on paper sign-in sheets, WhatsApp groups and Excel. Coaches spent more than 2 hours a day on admin, and athletes could not see their own progress.",
      insight: "Members who missed two weeks were gone within a month, and nobody could see it coming. 91% of athletes also wanted tomorrow's workout by 8 PM.",
      baseline: "2+ hours of admin a day · no digital workout log · no warning before a member left",
    },
    discovery: {
      research: "12 athlete interviews, 6 observation sessions in the gym, a survey of 45 members, 4 coach interviews, and a review of WODIFY, SugarWOD and Beyond the Whiteboard.",
      keyInsights: [
        "Athletes want to see progress without logging every detail",
        "Tomorrow's workout by 8 PM was the most requested feature",
        "Coaches manage the gym from a phone, between classes",
        "AI cut interview synthesis from 12 hours to 2 and surfaced the two-week absence signal",
      ],
    },
    solution: {
      approach: "Three products on one design system: an app for athletes, a mobile-first panel for coaches, and a website that brings in new members.",
      architecture: [
        "Athlete app: daily workout, one-tap logging, automatic personal records and leaderboard",
        "Admin panel: members, workouts, payments and push alerts from a phone",
        "Early warning: the last visit turns yellow after one week and red after two",
        "Movement library: a video for each movement in the workout of the day",
        "Website: 20+ headlines tested, 15 new members in the first month",
      ],
    },
    design: {
      direction: "One dark system. Color means something needs attention.",
      iterations: [
        { title: "Athlete app", rationale: "Dark by default, with a light mode in the profile. The bright green marks the workout and the athlete's own result." },
        { title: "Admin panel", rationale: "The same base and components, with more data per screen. Yellow means a week without a visit. Red means two." },
      ],
    },
    implementation: {
      specs: "35+ wireframes and 5 usability sessions. The app runs on Supabase. AI saved 25+ hours in research synthesis, headline variants and interface copy.",
      constraints: "Gym WiFi is slow, and a live leaderboard felt broken. The app now shows the result at once and confirms it with the server in the background.",
    },
    outcomes: {
      metrics: [
        { label: "Coach Admin Time", before: "2+ hrs/day", after: "35 min/day", delta: "↓70%" },
        { label: "Workout Logging", before: "0%", after: "78%", delta: "↑78pp" },
        { label: "Member Churn", before: "Baseline", after: "-23%", delta: "↓23%" },
        { label: "Class Attendance", before: "Baseline", after: "+12%", delta: "↑12%" },
        { label: "Website Conversion", before: "Baseline", after: "+34%", delta: "↑34%" },
        { label: "Delivery Time", before: "16 weeks (estimate)", after: "8 weeks", delta: "↓50%" },
      ],
      impact: "I use this product every day as an owner. That is the fastest feedback a designer can get.",
    },
    details: [
      { src: "/images/details/guro-1.webp", alt: "Member list sorted by last visit, with 23 and 17 days in red and 9 days in yellow", title: "Who stopped coming", body: "Sort by last visit and the members at risk go to the top. The coach can write to them before they leave. Sample data." },
      { src: "/images/details/guro-2.webp", alt: "Leaderboard with the athlete's own row highlighted", title: "Your row stands out", body: "The athlete's own result has a green outline. They find their place without a search." },
      { src: "/images/details/guro-3.webp", alt: "Strength block with sets and load in a green bar", title: "Readable from the floor", body: "Sets and load are the largest element on the screen. An athlete reads them with the phone next to the bar." },
    ],
    featured: true,
  },
  {
    id: "eyefly-analytics",
    slug: "eyefly-analytics",
    title: "Eyefly Analytics",
    subtitle: "A sales dashboard for real estate developers, from zero to launch",
    hook: { metric: "-85% Report Time", statement: "Sales directors spent Sundays building reports by hand. This dashboard turns 47 data points into a clear list of which units to push on Monday." },
    tags: ["0→1 Product", "Data Visualization", "B2B SaaS"],
    media: { accent: "#16bccd", desktop: [desktop("eyefly-desktop", "Eyefly analytics dashboard", 1803 / 1600)], phones: [phone("eyefly-phone", "Eyefly analytics on mobile")] },
    year: "2024",
    role: "Lead UX/UI and Product Designer",
    timeline: "12 weeks, discovery to MVP",
    team: ["1 Product Manager", "2 Frontend Engineers", "1 Backend Engineer", "1 Data Analyst"],
    problem: {
      context: "Eyefly's virtual tours let buyers explore a property in 3D. Developers could not see which units drew interest, and several enterprise clients were ready to leave.",
      insight: "People who saved a unit as a favorite converted at 8 times the rate of casual visitors. The data was there, but sales teams could not see it.",
      baseline: "6+ hours of manual reports a week · no data behind lead priorities · enterprise accounts at risk",
    },
    discovery: {
      research: "8 developer interviews in 3 market segments, 5 sales workflow sessions, 3 executive interviews, 6 competitor reviews and an audit of the 47 data points.",
      keyInsights: [
        "\"I need to know which units to push before my Monday meeting\"",
        "Favorites predict a sale better than visits",
        "Projects with 5+ towers need filters before they need more charts",
        "\"I need insights, not just data. Tell me what to do.\"",
      ],
    },
    solution: {
      approach: "Three levels of detail: a summary to read at a glance, a view per tower, and the status of each unit.",
      architecture: [
        "Level 1: visits, favorites, leads and session time, each with its trend",
        "Level 2: a tower filter that stays active across every section",
        "Level 3: a floor-by-floor grid that shows sold and available units",
        "The recommendation comes first, and the data that supports it comes after",
      ],
    },
    design: {
      direction: "Dense, but easy to scan. The most urgent decision goes on top.",
      iterations: [
        { title: "V1: Data table", rationale: "All 47 data points at once. People felt lost." },
        { title: "V2: Charts", rationale: "Better for trends, but directors still could not tell which units to push." },
        { title: "V3: Recommendation first (Final)", rationale: "In testing, people found the key metric within 5 seconds." },
      ],
    },
    implementation: {
      specs: "24 reusable components, a palette safe for color blindness and 5 usability sessions. Prototypes used real data, which exposed scaling problems before the build.",
      constraints: "The architecture did not support live data. An update every 60 seconds felt current and kept the load low during Monday peaks.",
    },
    outcomes: {
      metrics: [
        { label: "Weekly Reporting", before: "6+ hrs", after: "Under 1 hr", delta: "↓85%" },
        { label: "Lead Conversion", before: "Baseline", after: "+40%", delta: "↑40%" },
        { label: "Usability (SUS)", before: "68 (benchmark)", after: "94", delta: "+26 pts" },
        { label: "Enterprise Retention", before: "At risk", after: "100%", delta: "0 churn" },
        { label: "Daily Active Usage", before: "0%", after: "78%", delta: "↑78pp" },
        { label: "New Enterprise Deals", before: "Pipeline", after: "3 closed", delta: "Analytics cited" },
      ],
      impact: "\"The favorites metric alone helped us close 15% more deals.\" No client left after launch.",
    },
    details: [
      { src: "/images/details/eyefly-1.webp", alt: "Summary cards for visits, favorites and leads", title: "Three numbers first", body: "Visits, favorites and leads share the top row. Favorites sit in the middle because they predict a sale better than visits." },
      { src: "/images/details/eyefly-2.webp", alt: "Most visited and most saved units", title: "Which units to push", body: "Most visited on one side, most saved on the other. A unit that leads both lists is the Monday priority." },
      { src: "/images/details/eyefly-3.webp", alt: "Table with leads per tower", title: "The detail comes last", body: "The full table is at the end, for people who need to check the number behind the recommendation." },
    ],
    featured: true,
  },
  {
    id: "cuerpo",
    slug: "cuerpo",
    title: "Cuerpo",
    subtitle: "A body and meal tracker with a 3D model you can measure and a camera that reads your plate",
    hook: { metric: "7 Sections to 2", statement: "I built Cuerpo for myself. A body scan, a tape measure and every meal of the day now fit in two screens and one camera button." },
    tags: ["0→1 Product", "3D Interface", "Built with AI"],
    media: { accent: "#ea8a62", phones: [phone("cuerpo-body", "Cuerpo body screen with a 3D model and tape measures"), phone("cuerpo-today", "Cuerpo today screen with the meal plan"), phone("cuerpo-plate", "Cuerpo plate analysis with calories and macros")] },
    year: "2026",
    role: "Product Designer and Builder",
    timeline: "December 2026",
    team: ["Solo project", "Built with Claude"],
    problem: {
      context: "A body scan gives you a sheet with dozens of numbers. A diet gives you a list. Neither one tells you what to eat now, or whether last month worked.",
      insight: "People stop logging when it feels like data entry. The app had to ask for less and show more.",
      baseline: "Scans on paper · meals in memory · no link between them",
    },
    discovery: {
      research: "My own use: scan reports, a survey of my tastes and schedule, and every moment where I skipped a log.",
      keyInsights: [
        "Four things matter every day: weight, goal, measures and meals. The rest can work in the background",
        "A number means little without a place. \"Trunk\" is clear on a body and abstract in a table",
        "Typing a meal takes more effort than eating it, so the camera has to do the first draft",
        "A plan that repeats the same plates is abandoned, however correct it is",
      ],
    },
    solution: {
      approach: "Two screens and one button. Today answers what to eat. Body answers how it is going. The camera logs the rest.",
      architecture: [
        "3D body: turn it, tap a zone and slide a ruler to log a measure",
        "Fat and muscle by zone, colored on the same model from the scan",
        "Plate photo: Claude estimates each food, and the code adds up the totals",
        "Four weeks of menus: 28 days and 35 dishes, each one replaceable",
        "Scan reader: a photo of the report becomes data, after a review",
      ],
    },
    design: {
      direction: "Fewer screens. Bigger answers.",
      iterations: [
        { title: "V1: The full dashboard", rationale: "Seven sections with every metric in the report. Complete, and too much to open at breakfast. Rejected." },
        { title: "V2: Photo first", rationale: "The plate camera and a home screen widget. Logging got faster, but the seven sections stayed." },
        { title: "V3: Two screens (Final)", rationale: "Only weight, goal, measures and meals. The flat silhouette became a 3D body that you can measure." },
      ],
    },
    implementation: {
      specs: "Three.js for the body, Supabase for the history and Claude for the plate and the scan. The data on this page is fictional, and the dish photos are AI-generated.",
      constraints: "An estimate from a photo can be wrong. Portions are editable, the confidence level is visible, and nothing is saved before a review.",
    },
    outcomes: {
      metrics: [
        { label: "Main Sections", before: "7", after: "2 and a camera", delta: "-5" },
        { label: "Meal Logging", before: "Typing", after: "One photo", delta: "Review and save" },
        { label: "Menus in Rotation", before: "6", after: "28", delta: "35 dishes" },
      ],
      impact: "Removing five sections made the product better than any feature I added to it.",
    },
    gallery: [
      { src: "/images/screens/cuerpo-today.webp", caption: "Today screen with lunch, its calories and one button to log it", title: "What do I eat now?", body: "The next meal opens first, with its portions. One tap logs it. Another tap swaps it for a different dish." },
      { src: "/images/screens/cuerpo-ruler.webp", caption: "Waist measure with a sliding ruler under the 3D body", title: "A ruler, not a keyboard.", body: "Tap the waist and the camera moves in. Slide to the number, and the body changes shape as you slide." },
      { src: "/images/screens/cuerpo-body.webp", caption: "Body screen with weight, goal and measures on the model", title: "Every number has a place.", body: "Weight and goal at the top. Measures, fat and muscle on the body, not in a table." },
    ],
    featured: true,
  },
  {
    id: "arrullo",
    slug: "arrullo",
    title: "Arrullo",
    subtitle: "A baby sleep tracker that two parents share in real time",
    hook: { metric: "2 Parents, 1 Timer", statement: "I built Arrullo for my own family. Both parents see the same nap timer, get an alert when a nap starts or ends, and know when the next one is due." },
    tags: ["0→1 Product", "PWA", "Built with AI"],
    media: { accent: "#f5b567", phones: [phone("arrullo-today", "Arrullo next nap prediction"), phone("arrullo-timer", "Arrullo live timer"), phone("arrullo-analysis", "Arrullo sleep analysis")] },
    year: "2026",
    role: "Product Designer and Builder",
    timeline: "December 2026",
    team: ["Solo project", "Built with Claude"],
    problem: {
      context: "Two parents share the care of one baby, but each one only knows what they saw. Is the baby asleep? Since when? When is the next nap?",
      insight: "A sleep log only helps if both parents see the same thing at the same moment, without asking each other.",
      baseline: "One baby · two parents · no shared view of sleep",
    },
    discovery: {
      research: "My own use as a parent, with Huckleberry and Napper as references.",
      keyInsights: [
        "The main question is \"when is the next nap?\", so the answer leads the home screen",
        "Both parents can start the same nap, so the app must keep one record, not two",
        "Logs are often late or wrong, so every record can be edited",
        "Sleep changes with age, so wake windows cannot be fixed",
      ],
    },
    solution: {
      approach: "An installable web app with one shared state per family, synced in real time.",
      architecture: [
        "Family link: a 6-character code or a QR, for up to 6 caregivers",
        "Shared timer: start, pause or end a nap from any phone",
        "Push alerts: nap start, nap end and reminders sent by the server",
        "Analysis: 7-day trends, typical times and wake windows that adjust",
        "Guidance: the move from two naps to one, and signs of sleep regression",
      ],
    },
    design: {
      direction: "Calm and dark. Made to read at a glance, at night, with one hand.",
      iterations: [
        { title: "V1: Interactive prototype", rationale: "A working version to test the shared timer and alerts before building the product." },
        { title: "V2: Installable app (Final)", rationale: "Real push alerts, family link, editable records and a 24-hour view of actual against predicted sleep." },
      ],
    },
    implementation: {
      specs: "React and Supabase, with real-time sync, Web Push and scheduled server jobs. The screens on this page show fictional data.",
      constraints: "An iOS 26 bug made the installed app shorter than the screen. One CSS rule on the document height fixed it.",
    },
    outcomes: {
      metrics: [
        { label: "Nap Timer", before: "None", after: "Live", delta: "Both phones" },
        { label: "Nap Alerts", before: "Ask each other", after: "Push", delta: "Automatic" },
        { label: "Wake Windows", before: "Fixed", after: "Adaptive", delta: "14-day data" },
      ],
      impact: "It is live and my family uses it. I took it from idea to installable product, with Claude as my coding partner.",
    },
    gallery: [
      { src: "/images/screens/arrullo-today.webp", caption: "Today screen with the next nap prediction", title: "The next nap, first.", body: "The ring counts down to the next nap. It answers the main question before any other data." },
      { src: "/images/screens/arrullo-timer.webp", caption: "Live nap timer shared between caregivers", title: "One nap, one timer.", body: "Pause, finish or correct the start time from any linked phone. A suggested end time keeps the day on track." },
      { src: "/images/screens/arrullo-analysis.webp", caption: "Analysis screen with 7 days of sleep and typical times", title: "Patterns, not guesses.", body: "Seven days of sleep, typical times and the real wake window. Automatic adjustment uses the last 14 days." },
    ],
    featured: true,
  },
  {
    id: "workplace-well",
    slug: "workplace-well",
    title: "WorkplaceWell",
    subtitle: "Two-minute wellness breaks inside Slack and Teams",
    hook: { metric: "78% More Connected", statement: "Remote teams did not want another wellness app. We put 2-minute activities inside the tools they already use, and 78% of users felt more connected." },
    tags: ["UX Research", "Product Design", "Remote Work"],
    media: { accent: "#6cc3ee", desktop: [desktop("workplace-desktop", "WorkplaceWell dashboard"), desktop("workplace-desktop-2", "WorkplaceWell meditation session")] },
    year: "2023",
    role: "Product Designer",
    timeline: "10 weeks",
    team: ["1 Product Manager", "2 Engineers", "1 Clinical Psychologist (consultant)"],
    problem: {
      context: "Remote employees had many meetings and little connection. 78% felt disconnected and 60% reported high stress. The tools on the market all asked for a new habit.",
      insight: "In testing, almost nobody adopted a separate wellness app. The activity had to come to the workday, not the other way around.",
      baseline: "78% felt disconnected · 60% reported high stress · almost no adoption of separate apps",
    },
    discovery: {
      research: "15 interviews across several industries, 300+ survey responses, and a review of Calm, Headspace for Work, Donut and Culture Amp.",
      keyInsights: [
        "People accept 2–5 minutes inside a tool they already have open",
        "Team activities had 3 times the adoption of individual ones",
        "No product combined personal support with team connection",
        "People share their mood only if it stays anonymous",
      ],
    },
    solution: {
      approach: "Short activities inside Slack and Teams, weekly team challenges and an anonymous mood check.",
      architecture: [
        "Daily check: a 30-second team ritual in Slack or Teams",
        "2-minute exercises for breathing, focus and movement",
        "Weekly team challenges, collaborative and not competitive",
        "Anonymous mood board: managers see only group trends",
        "A library reviewed by therapists, there when people look for it",
      ],
    },
    design: {
      direction: "Warm and human. Never clinical, never corporate.",
      iterations: [
        { title: "V1: Separate mobile app", rationale: "Almost no adoption in testing. Discarded." },
        { title: "V2: Inside Slack and Teams (Final)", rationale: "People used it where they already worked. Adoption was 3 times higher." },
      ],
    },
    implementation: {
      specs: "Slack Block Kit components, a responsive web app for detail, and integrations with Google Calendar, Teams and Slack.",
      constraints: "Slack limits how many messages an app can send. We let each person choose the frequency, and the limit became a setting people valued.",
    },
    outcomes: {
      metrics: [
        { label: "Users Feeling Connected", before: "22%", after: "78%", delta: "↑56pp" },
        { label: "Reported Less Stress", before: "Baseline", after: "60%", delta: "60% of users" },
        { label: "Daily Engagement", before: "Baseline", after: "+35%", delta: "↑35%" },
        { label: "Adoption vs. Separate App", before: "Near zero", after: "3× higher", delta: "↑3×" },
      ],
      impact: "Tested in 3 companies with 200+ remote employees. An HR technology company later acquired the platform.",
    },
    details: [
      { src: "/images/details/workplace-1.webp", alt: "Two-minute break card and quick actions", title: "Two minutes, one click", body: "The daily break and the team chat are the first two actions on the screen." },
      { src: "/images/details/workplace-2.webp", alt: "List of team events", title: "Together, on the calendar", body: "Team sessions look like any other meeting: a date, a time and a button to join." },
      { src: "/images/details/workplace-3.webp", alt: "Guided meditation page", title: "Longer sessions, only if you want them", body: "The library holds longer exercises for people who look for them. Nothing pushes them." },
    ],
    featured: false,
  },
  {
    id: "multimega",
    slug: "multimega",
    title: "MultiMega CRM",
    subtitle: "An order system that replaced phone calls and spreadsheets",
    hook: { metric: "+80% Productivity", statement: "MultiMega tracked orders by phone and spreadsheet. I designed and built a CRM where clients check their own orders. Phone calls fell 30%." },
    tags: ["CRM", "UX Strategy", "Front-End"],
    media: { accent: "#0067b1", desktop: [desktop("multimega-desktop", "MultiMega admin sign-in")], phones: [phone("multimega-phone", "MultiMega client sign-in")] },
    year: "2023",
    role: "UX Designer and Front-End Developer",
    timeline: "12 weeks",
    team: ["2 Developers", "Administrators", "Stakeholders"],
    problem: {
      context: "Orders lived in calls, spreadsheets and messages. Nobody had the current status, and staff spent hours looking for it.",
      insight: "Clients did not call because they liked to call. They had no other way to know.",
      baseline: "Order status only by phone · data split between teams · no live tracking",
    },
    discovery: {
      research: "Interviews with sales, operations and admin teams, a review of their daily workflow, and a comparison with similar CRMs.",
      keyInsights: [
        "Clients preferred to check the status themselves",
        "Staff needed notes, dates and photos in one place",
        "Visible status would remove most calls without changing how clients work",
      ],
    },
    solution: {
      approach: "One system for the team and a portal for clients, both with the same live status.",
      architecture: [
        "Order dashboard: the current status of every active order",
        "Client portal: check an order without a call",
        "Notes and photos inside each order",
        "Shared calendar for the team",
        "A record of who changed what",
      ],
    },
    design: {
      direction: "Every screen has one job.",
      iterations: [
        { title: "Phase 1: Wireframes", rationale: "Flows approved with stakeholders before any visual design." },
        { title: "Phase 2: Interface (Final)", rationale: "Tested with the administrators who use it every day, not only with executives." },
      ],
    },
    implementation: {
      specs: "I led UX, prototypes and front-end development, for desktop and tablet.",
      constraints: "The backend could not change. I designed the interface around the existing data.",
    },
    outcomes: {
      metrics: [
        { label: "Team Productivity", before: "Baseline", after: "+80%", delta: "↑80%" },
        { label: "Phone Inquiries", before: "Baseline", after: "-30%", delta: "↓30%" },
        { label: "Client Satisfaction", before: "Baseline", after: "+100%", delta: "↑100%" },
        { label: "Order Processing Time", before: "Baseline", after: "-40%", delta: "↓40%" },
      ],
      impact: "Staff stopped chasing order status and went back to managing orders.",
    },
    featured: false,
  },
  {
    id: "nova-crm",
    slug: "nova-crm",
    title: "NovaHome CRM",
    subtitle: "Order tracking for clients, one workspace for staff",
    hook: { metric: "+65% Satisfaction", statement: "NovaHome clients had to call to know where their order was. The redesign gave them a portal and gave staff one workspace. Satisfaction rose 65%." },
    tags: ["CRM", "UX Strategy", "Front-End"],
    media: { accent: "#4f46e5", desktop: [desktop("nova-desktop", "NovaHome customer list")], phones: [phone("nova-phone", "NovaHome order search")] },
    year: "2022",
    role: "UX/UI Designer and Front-End Developer",
    timeline: "10 weeks",
    team: ["2 Developers", "Sales Teams", "Stakeholders"],
    problem: {
      context: "Orders ran on an old system and phone calls. Staff answered status questions instead of moving orders forward, and split data caused errors.",
      insight: "Staff did not need a better way to answer the phone. They needed it to ring less.",
      baseline: "No order tracking for clients · staff time spent on calls · split order data",
    },
    discovery: {
      research: "Stakeholder interviews, a review of the current workflow, and a study of client portals in other CRMs.",
      keyInsights: [
        "Clients called because they had no other option",
        "Several disconnected systems caused most errors",
        "Competitors with a client portal received far fewer calls",
      ],
    },
    solution: {
      approach: "A portal where clients track their order, connected to one workspace for staff.",
      architecture: [
        "Client portal: live order status",
        "Staff workspace: orders, notes and tasks together",
        "Client updates sent from the same screen",
        "An interface that looks like NovaHome, not like generic software",
      ],
    },
    design: {
      direction: "Clear for any client, with nothing to learn first.",
      iterations: [
        { title: "Phase 1: Wireframes", rationale: "Structure and flows tested with sales teams before visual design." },
        { title: "Phase 2: Interface (Final)", rationale: "Adjusted with feedback from the people who use it daily." },
      ],
    },
    implementation: {
      specs: "I led UX and front-end development, for desktop and tablet, on top of the existing backend.",
      constraints: "The backend could not change. The new interface hides its complexity from clients and staff.",
    },
    outcomes: {
      metrics: [
        { label: "Client Satisfaction", before: "Baseline", after: "+65%", delta: "↑65%" },
        { label: "Manual Inquiries", before: "Baseline", after: "-30%", delta: "↓30%" },
        { label: "Task Management", before: "Baseline", after: "+25%", delta: "↑25%" },
      ],
      impact: "Inquiries dropped in the first week, and staff had time to manage orders ahead of problems.",
    },
    featured: false,
  },
];
