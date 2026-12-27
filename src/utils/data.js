// Portfolio Content Data

// Hero Section Data
export const heroData = {
  tagline: "Consider it done —",
  name: "Vince Carl Viaña",
  title: "Full-Stack Developer",
  education: "Bachelor of Science in Information Technology",
  university: "University of Santo Tomas",
  expertise: "Expertise in Web & Mobile Development",
  image: {
    light: "/images/me/mewhite.webp",  // Light mode image
    dark: "/images/me/meblack.webp"      // Dark mode image
  },
  buttons: [
    { label: "Download Resume", type: "outline" },
    { label: "See Projects", type: "solid", link: "#projects" },
  ],
  status: "Available for Work",
};

// Skills Section Data - Categorized
export const skillsData = {
  // Featured skills for carousel (top skills to showcase)
  featured: [
    { name: "ReactJS", icon: "SiReact", description: "Main frontend framework. Shipped a quiz app at Blackfort, StudAI, Star Coloroof, and this portfolio." },
    { name: "Next.js", icon: "SiNextdotjs", description: "Built Saan Tayo Kakain, a live PWA, including API routes and dynamic OG images." },
    { name: "Node.js", icon: "SiNodedotjs", description: "Backend of StudAI: REST API, real-time quiz battles, and server-side scoring." },
    { name: "Express.js", icon: "SiExpress", description: "REST APIs for StudAI and Star Coloroof." },
    { name: "Laravel", icon: "SiLaravel", description: "Barangay 24/7: three-role access control, 7 models, deployed on DigitalOcean." },
    { name: "ASP.NET Core", icon: "SiDotnet", description: "Day-to-day stack at Blackfort. Ships full features on HMBITS, a live healthcare platform, after starting as an intern fixing bugs." },
    { name: "Flutter", icon: "SiFlutter", description: "Led a 3-person team building NamNam, a Firebase-backed restaurant app." },
    { name: "MySQL", icon: "SiMysql", description: "Schemas and queries for StudAI, Barangay 24/7, and the FAST payroll system, including transactional score updates." },
    { name: "Firebase", icon: "SiFirebase", description: "Firestore in NamNam and Realtime Database for live quiz battles in StudAI." },
    { name: "Supabase", icon: "SiSupabase", description: "Explored independently: auth, real-time subscriptions, and Postgres storage. Not used in a shipped project yet." },
    { name: "JavaScript", icon: "SiJavascript", description: "Vanilla JS client storefront with no framework: 26 products, search, filtering, and swipe gestures." },
    { name: "Tailwind CSS", icon: "SiTailwindcss", description: "Default styling for every recent project, including dark mode and the full design system of this site." },
    { name: "Figma", icon: "SiFigma", description: "Mocked up NamNam before building it, and turned client Figma designs into React at Blackfort." },
    { name: "Git", icon: "SiGit", description: "Daily use on solo and team projects: branching, rebasing, and PR review." },
    { name: "Azure DevOps", icon: "MdOutlineDevices", description: "Daily at Blackfort since the internship: sprint boards, pipelines, and PR reviews." },
  ],

  // All skills organized by category
  categories: [
    {
      name: "Frontend",
      skills: [
        { name: "HTML5", icon: "SiHtml5", description: "Semantic markup on every web project shipped, from tourism sites to quiz apps." },
        { name: "CSS3", icon: "SiCss3", description: "Hand-written responsive layouts and animations, no framework needed." },
        { name: "JavaScript", icon: "SiJavascript", description: "Vanilla JS client storefront with no framework: 26 products, search, filtering, and swipe gestures." },
        { name: "ReactJS", icon: "SiReact", description: "Main frontend framework. Shipped a quiz app at Blackfort, StudAI, Star Coloroof, and this portfolio." },
        { name: "Next.js", icon: "SiNextdotjs", description: "Built Saan Tayo Kakain, a live PWA, including API routes and dynamic OG images." },
        { name: "AngularJS", icon: "SiAngular", description: "Role-based SPAs for Viva La Vigan and the FAST payroll system, on ASP.NET MVC." },
        { name: "Tailwind CSS", icon: "SiTailwindcss", description: "Default styling for every recent project, including dark mode and the full design system of this site." },
        { name: "Bootstrap", icon: "SiBootstrap", description: "Responsive layouts in early academic and client projects." },
        { name: "Materialize", icon: "SiMaterialdesign", description: "UI of Viva La Vigan, a three-role tourism and blogging platform." },
        { name: "shadcn/ui", icon: "SiRadixui", description: "Accessible dialogs, sheets, and badges in this portfolio, on Radix and Tailwind." },
        { name: "TypeScript", icon: "SiTypescript", description: "Typed end to end on Saan Tayo Kakain: API responses, store slices, and test fixtures." },
        { name: "PWA", icon: "SiPwa", description: "Saan Tayo Kakain installs as an app, with a manifest and service worker, live at saantayokakain.today." },
        { name: "GSAP", icon: "SiGreensock", description: "Scroll animations on a client storefront that respect reduced-motion settings." },
        { name: "Zustand", icon: "MdOutlineTerminal", description: "Game state in Saan Tayo Kakain, including a fix for a hydration race condition." },
      ],
    },
    {
      name: "Backend",
      skills: [
        { name: "Node.js", icon: "SiNodedotjs", description: "Backend of StudAI: REST API, real-time quiz battles, and server-side scoring." },
        { name: "Express.js", icon: "SiExpress", description: "REST APIs for StudAI and Star Coloroof." },
        { name: "Laravel", icon: "SiLaravel", description: "Barangay 24/7: three-role access control, 7 models, deployed on DigitalOcean." },
        { name: "RESTful APIs", icon: "SiExpress", description: "Built them in Express, Laravel, and ASP.NET, and consumed Google Places and Strapi." },
        { name: "MVC Architecture", icon: "SiDotnet", description: "Same pattern across Laravel, ASP.NET MVC, and AngularJS projects." },
        { name: "ASP.NET Core", icon: "SiDotnet", description: "Day-to-day stack at Blackfort. Ships full features on HMBITS, a live healthcare platform, after starting as an intern fixing bugs." },
        { name: "MediatR (CQRS)", icon: "SiDotnet", description: "CQRS command and query handlers on HMBITS and BF Timesheet at Blackfort." },
        { name: "Swagger", icon: "SiSwagger", description: "Documents HMBITS API endpoints for the team." },
        { name: "Blazor WebAssembly", icon: "SiDotnet", description: "Client side of HMBITS at Blackfort, shipping full features, not only bug fixes." },
        { name: "Telerik UI", icon: "SiDotnet", description: "Grids, forms, and dialogs on HMBITS and BF Timesheet." },
        { name: "GraphQL", icon: "SiGraphql", description: "Queried a Strapi GraphQL API with generated types on the BF Website Revamp." },
      ],
    },
    {
      name: "Mobile",
      skills: [
        { name: "Flutter", icon: "SiFlutter", description: "Led a 3-person team building NamNam, a Firebase-backed restaurant app." },
        { name: "Dart", icon: "SiDart", description: "Language behind NamNam and the Flutter coursework apps." },
        { name: "Android Studio", icon: "SiAndroidstudio", description: "Native Android coursework in Kotlin and XML, recreating Netflix, Instagram, and Maya screens." },
        { name: "Kotlin", icon: "SiKotlin", description: "Android coursework apps covering activities, intents, and RecyclerViews." },
      ],
    },
    {
      name: "Database & CMS",
      skills: [
        { name: "MySQL", icon: "SiMysql", description: "Schemas and queries for StudAI, Barangay 24/7, and the FAST payroll system, including transactional score updates." },
        { name: "Supabase", icon: "SiSupabase", description: "Explored independently: auth, real-time subscriptions, and Postgres storage. Not used in a shipped project yet." },
        { name: "Firebase", icon: "SiFirebase", description: "Firestore in NamNam and Realtime Database for live quiz battles in StudAI." },
        { name: "HeidiSQL", icon: "SiMysql", description: "Everyday tool for inspecting and debugging MySQL." },
        { name: "PostgreSQL", icon: "SiPostgresql", description: "Database behind BF Timesheet at Blackfort, accessed through EF Core. Also explored through Supabase." },
        { name: "Entity Framework Core", icon: "SiDotnet", description: "Migrations, seed data, and queries on HMBITS's live MySQL and SQL Server databases." },
        { name: "SQL Server", icon: "SiDotnet", description: "One of two databases HMBITS supports, alongside MySQL, through the same EF Core code." },
        { name: "Strapi", icon: "SiStrapi", description: "Consumed its REST API for the Learning Library quiz app, and wired its GraphQL content for the BF website." },
        { name: "Redis", icon: "SiRedis", description: "Upstash Redis rate limiter on Saan Tayo Kakain, shared across serverless instances." },
      ],
    },
    {
      name: "DevOps & Tools",
      skills: [
        { name: "Git", icon: "SiGit", description: "Daily use on solo and team projects: branching, rebasing, and PR review." },
        { name: "GitHub", icon: "SiGithub", description: "PR-based code review and team repos across the internship and school projects." },
        { name: "Azure DevOps", icon: "MdOutlineDevices", description: "Daily at Blackfort since the internship: sprint boards, pipelines, and PR reviews." },
        { name: "Digital Ocean", icon: "SiDigitalocean", description: "StudAI and Barangay 24/7 run on it, Barangay in Docker on App Platform with managed MySQL." },
        { name: "Docker", icon: "SiDocker", description: "BF Timesheet dev environment at Blackfort, and the container for Barangay 24/7." },
        { name: "GitHub Copilot", icon: "SiGithubcopilot", description: "Used for boilerplate and API exploration, with output always reviewed." },
        { name: "Claude Code", icon: "MdOutlineTerminal", description: "Used for multi-file refactors and shipping this portfolio." },
        { name: "Vercel", icon: "SiVercel", description: "Hosts this portfolio, Saan Tayo Kakain, and a client storefront with a Content Security Policy." },
        { name: "AWS", icon: "SiAmazonwebservices", description: "Hosted this portfolio on S3, CloudFront, and Lambda before moving to Vercel. The AWS deploy is kept as a manual option." },
        { name: "GitHub Actions", icon: "SiGithubactions", description: "Runs Playwright E2E tests on every push for Saan Tayo Kakain." },
      ],
    },
    {
      name: "Design & QA",
      skills: [
        { name: "Figma", icon: "SiFigma", description: "Mocked up NamNam before building it, and turned client Figma designs into React at Blackfort." },
        { name: "Adobe Photoshop", icon: "SiAdobephotoshop", description: "Visual assets and mockup graphics for web and social projects." },
        { name: "UI/UX Design", icon: "MdOutlineDevices", description: "Designed NamNam's UI and this portfolio's layout, mobile experience, and dark mode." },
        { name: "Manual Testing", icon: "MdOutlineCheckCircle", description: "Test cases on internship bug tickets and two paid Upwork QA contracts." },
        { name: "Cross-browser Compatibility", icon: "MdOutlineDevices", description: "Checked behavior across Chrome, Firefox, Edge, and Safari on ExperienceMIMAROPA and Upwork client platforms." },
        { name: "UX Validation", icon: "MdOutlineCheckCircle", description: "Written usability feedback for two Upwork client platforms." },
        { name: "Postman", icon: "SiPostman", description: "Verifies endpoints and payloads before they reach the frontend." },
        { name: "Python", icon: "SiPython", description: "DeepEval suite for StudAI's AI features, all 9 test cases passed." },
        { name: "Playwright", icon: "MdOutlineBugReport", description: "Full E2E suite for Saan Tayo Kakain, with network mocking and mobile viewports." },
        { name: "Bug Tracking", icon: "MdOutlineBugReport", description: "Reproduces, fixes, and ships bug tickets on Azure DevOps at Blackfort." },
        { name: "Copywriting", icon: "MdOutlineEditNote", description: "Web copy for client projects and content for pages with 10K to over 1M followers." },
        { name: "Social Media Mgmt", icon: "MdOutlineEditNote", description: "Ran content calendars for online influencer pages from 2022 to 2025." },
      ],
    },
  ],
};

// Projects Section Data
// Group headers in the project list, strongest first. Every project needs a matching `category`.
export const projectCategories = [
  { id: "blackfort", label: "Blackfort", sublabel: "Full-time & Intern" },
  { id: "freelance", label: "Freelance" },
  { id: "personal", label: "Personal" },
  { id: "school", label: "School & Academic" },
];

export const projectsData = [
  {
    title: "HMBITS - Human Milk Bank Information Tracking System",
    category: "blackfort",
    role: "Software Engineer (Full-Stack) · Blackfort Consulting PH",
    period: "July 2026 - Present",
    tech: ["C#", "ASP.NET Core", "Blazor WebAssembly", "MediatR (CQRS)", "Web API", "REST API", "Swagger", "Entity Framework Core", "MySQL", "SQL Server", "Telerik UI", "Azure DevOps"],
    highlights: [
      "Owns full-stack features on HMBITS, a live healthcare platform that tracks donor milk from registration through pasteurization and dispensing, with role-based access for staff, admin, and donor-facing users. Moved from fixing internship bug tickets to shipping complete features across a C#, ASP.NET Core Web API, and Blazor WebAssembly stack in an Agile team",
      "Led the multi-tenant rework across milk banks. Audited and reworked the data access, permissions, and reporting that assumed a single milk bank, so staff, records, and inventory are now scoped and isolated per milk bank",
      "Worked on a versioned dynamic form system for donor screening, consent, and physical exam workflows. Every update to a form template is saved as a new version instead of overwriting history",
      "Gained hands-on production experience writing Entity Framework Core migrations, seeding reference data, and caching API responses against an already-deployed database",
      "Split inventory into In-System and Non-System tracking, with a manual ledger and Excel import and export for stock recorded outside the normal donation pipeline. Added a Total Bottles metric that combines both into one accurate total on the Inventory dashboard",
      "Diagnosed and fixed production issues reported by QA and a partner mobile team, including a file download that failed only in deployment and an Excel import that showed raw technical errors to users. Also delivered a donor email verification status, shown as a clear visual indicator on the staff-facing Donors grid",
      "Collaborated with engineering, QA, and product each sprint: picked up backlog items and bug tickets, designed the approach, implemented and tested across the full stack, and documented REST API endpoints with Swagger for the team"
    ],
    images: [
      "/images/HMBS1.webp",
      "/images/HMBS2.webp",
      "/images/HMBS3.webp",
      "/images/HMBS4.webp",
      "/images/HMBS5.webp",
      "/images/HMBS6.webp",
    ],
    useContain: true,
    link: null,
    isPrivate: true,
  },
  {
    title: "StudAI - AI-Driven Study Buddy",
    category: "school",
    role: "Full-Stack Developer · Capstone Project",
    period: "Aug - Dec 2025",
    tech: ["ReactJS", "Tailwind CSS", "Node.js", "Express.js", "MySQL", "Firebase", "DigitalOcean", "GitHub"],
    highlights: [
      "Built a quiz platform with manual quiz creation, AI quiz generation from notes, and four question types, including matching with partial credit",
      "Added 6-digit share codes with cross-user import, and unified leaderboards across original and imported copies through a shared quiz ID. Scoring runs server-side, with a daily cap enforced",
      "Built an adaptive difficulty mode that reorders the question queue mid-quiz based on rolling accuracy, checked every 2 questions. Scoring is weighted by difficulty (Easy=1, Medium=2, Hard=3), and the full adaptive journey is recorded per attempt for review",
      "Built real-time quiz battles on Firebase Realtime Database, with live score sync, emoji reactions, and per-player connection status. Disconnected players get a 5-minute grace period to reconnect and resume, forfeits are handled, and final results sync to MySQL in a single transaction",
      "Hardened the quiz system against edge cases: timer expiry race conditions, non-host start attempts (rejected server-side), duplicate PIN retry loops, and battles that end cleanly when the source quiz is deleted mid-game",
      "Supported QA by fixing bug tickets from the testing team and helping write test cases, following each bug from report to resolution",
      "Built an AI evaluation suite solo with DeepEval, using GPT-3.5-turbo as an LLM judge. It tests note summarization and chatbot responses across 9 test cases with SummarizationMetric, FaithfulnessMetric, and AnswerRelevancyMetric. All 9 passed, with scores synced to the Confident AI dashboard"
    ],
    images: [
      "/images/STDS1.webp",
      "/images/STDS2.webp",
      "/images/STDS3.webp",
      "/images/STDS4.webp",
      "/images/STDS5.webp",
      "/images/STDS6.webp",
    ],
    useContain: true,
    link: null,
    github: "https://github.com/npsangco/StudAI",
    isPrivate: false,
  },
  {
    title: "Saan Tayo Kakain",
    category: "personal",
    useContain: true,
    role: "Full-Stack Developer & QA · Personal Project",
    period: "May 2026",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion", "Lottie", "Google Places API", "Upstash Redis", "Tally", "Playwright", "PWA", "Vercel"],
    highlights: [
      "Built and shipped a GPS-based restaurant picker PWA, live at saantayokakain.today. It has a custom design system, 3 game modes animated with Framer Motion, Lottie loading screens, a server-side API proxy, an E2E test suite, and dynamic OG images. Solo, from architecture to deployment",
      "Built a server-side API proxy with input allowlisting, radius validation, AbortController timeouts, and a per-IP rate limiter. The in-memory limiter did not hold across serverless instances, so it moved to Upstash Redis with INCR + EXPIRE for one shared atomic counter",
      "Added a coordinate-bucketed cache (~1km grid, 15min TTL) so nearby users share one result and redundant Google API calls are eliminated",
      "Built a Playwright E2E suite covering all screens, edge cases, and back-button loopholes. It uses network route mocking, custom typed fixtures, localStorage injection to set up state, and mobile viewport tests at real phone dimensions",
      "Fixed a hydration race condition: Zustand persist middleware started empty on mount, so redirect guards fired on ghost data. A custom useHydrated hook, built on a lazy useState initializer and an onFinishHydration subscription, holds them back until the stored state loads",
      "Built a feedback prompt with Tally's JS SDK that opens once after a user returns from Google Maps directions. It detects the return with visibilitychange, falls back to a 15s idle timer, and never repeats after submit",
      "Generated OG images dynamically with Next.js ImageResponse and a custom font loaded via readFileSync, so shared links show Twitter card previews without a third-party service"
    ],
    images: [
      "/images/STKS1.webp",
      "/images/STKS2.webp",
      "/images/STKS3.webp",
      "/images/STKS4.webp",
    ],
    link: "https://www.saantayokakain.today",
    github: "https://github.com/ItsyBinsy/saan-tayo-kakain",
    isPrivate: false,
  },
  {
    title: "The Learning Library Daily Drill (WikayGaling) - Filipino Vocabulary Quiz App",
    category: "blackfort",
    role: "Software Engineer Intern, then Software Engineer (Full-Stack) · Blackfort Consulting PH",
    period: "Mar 2026 - May 2026, Dec 2026 - Present",
    tech: ["ReactJS", "Tailwind CSS", "REST API", "Strapi v5", "Azure DevOps", "GitHub"],
    highlights: [
      "Stayed on this client project after the internship and is now its sole developer, owning features end to end across the React frontend and the Strapi CMS, including quiz sound effects with a saved mute setting and a bonus puzzle",
      "Built a bonus picture puzzle after the last question, with its picture, time limit, and bonus stars set per quiz in Strapi. The image is cut into a 3x3 board with CSS background positioning and shuffled with Fisher-Yates",
      "Saved the puzzle's start time instead of the seconds left, so a refresh cannot reset the clock. Added a PuzzlePending quiz status that becomes Completed only when the puzzle is solved or time runs out, so streaks, total stars, and rank update only when the player finishes",
      "Turned the client's informal requests, sent over Messenger, into written work items with acceptance criteria, approved in a single pass",
      "Collaborated on Figma designs and built them into production-ready React components, adapting to client feedback throughout",
      "Worked in a professional Agile/Scrum team environment at a consulting firm, navigating Azure DevOps boards, resolving bug tickets, submitting PRs for code review, and shipping features across sprints alongside senior engineers",
      "Built the complete quiz frontend in React including multiple question formats (image-based, word cloud, pure text), countdown timers, star-based scoring, and localStorage persistence that saves progress on every answer so users on unstable connections never lose their session mid-quiz",
      "Consumed Strapi v5 REST API to fetch quiz content, gaining hands-on experience with headless CMS architecture, content schema design, and how media and relational fields are structured and served to a frontend"
    ],
    images: [
      "/images/TLLS1.webp",
      "/images/TLLS2.webp",
      "/images/TLLS3.webp",
      "/images/TLLS4.webp",
    ],
    useContain: true,
    link: "https://wikaygaling-dev.blackfortconsulting.com/",
    isPrivate: false,
  },
  {
    title: "Digital Subscriptions Storefront",
    category: "freelance",
    role: "Frontend Developer · Freelance Project",
    period: "Jun 2026 - Dec 2026",
    tech: ["JavaScript", "HTML5", "CSS3", "GSAP", "Vercel", "GitHub"],
    highlights: [
      "Built and shipped a mobile-first storefront for a client in vanilla JavaScript with no framework or build step, rendering a catalog of 26 products and 49 plans from a single data file, so adding a product or changing a plan is a data edit instead of a markup change.",
      "Built the pricelist browsing flow with category tabs, live search, and a see-more limit, where the plan picked in the mobile sheet sets a pre-filled Telegram order message so buyers reach the seller with the product and tier already written.",
      "Engineered a mobile bottom sheet for plan selection with swipe-to-dismiss, ignoring horizontal gestures and dragging only when the list is scrolled to the top, then fixed a scroll jump on close by replacing a position:fixed body lock with a class-based overflow lock.",
      "Handled real mobile browser quirks, including a JavaScript-measured viewport height fallback for browsers without svh units, in-app browser detection for Facebook, Instagram, and Telegram, and skipping the hero video on data-saver or 2G connections.",
      "Added GSAP ScrollTrigger entrance animations that respect reduced-motion preferences, native dialog FAQ modals sized with dynamic viewport units, and security headers including a Content Security Policy configured in Vercel.",
    ],
    images: ["/images/DSS1.webp", "/images/DSS2.webp"],
    useContain: true,
    link: null,
    isPrivate: true,
  },
  {
    title: "NamNam - Restaurant Discovery and Review App",
    category: "school",
    role: "Team Lead & Lead Developer · Academic Project",
    period: "May 2026",
    tech: ["Flutter", "Dart", "Cloud Firestore", "Firebase Authentication", "Firebase Storage", "GitHub"],
    highlights: [
      "Led a 3-person team through a full mobile app lifecycle, from wireframes and mockups to a working Flutter build, overseeing architecture decisions, NoSQL schema design, and overall code quality",
      "Built a multi-parameter real-time search across name, category, and star rating using Cloud Firestore composite queries, with results updating live as users type",
      "Implemented an automated rating aggregation system using Firestore listeners that recalculates and propagates restaurant average ratings instantly on every new review submission",
      "Handled cross-document data cascading so profile picture updates reflect across all existing review documents, maintaining data consistency without a traditional backend",
      "Integrated Firebase Authentication with Google Sign-In and email/password login, Cloud Firestore for real-time data, and Firebase Storage for photo uploads, covering the full Firebase suite across auth, database, and storage"
    ],
    images: ["/images/NAMS1.webp", "/images/NAMS2.webp", "/images/NAMS3.webp"],
    useContain: true,
    link: null,
    github: "https://github.com/ItsyBinsy/namnam",
    isPrivate: false,
  },
  {
    title: "BF Timesheet - Timesheet Management System",
    category: "blackfort",
    role: "Software Engineer Intern (Full-Stack) · Blackfort Consulting PH",
    period: "Feb 2026 - May 2026",
    tech: [".NET 9 Web API", "Blazor WebAssembly", "MediatR (CQRS)", "Telerik UI", "Entity Framework Core", "PostgreSQL", ".NET Aspire", "Docker", "Azure DevOps"],
    highlights: [
      "Contributed to an enterprise timesheet and HR system as a full-stack intern, working in a Clean Architecture codebase with CQRS, MediatR, and Blazor WebAssembly alongside senior engineers",
      "Fixed bug tickets across the Blazor WebAssembly client and the ASP.NET Core Web API, following the team's code style and architecture patterns, and delivered within sprint estimates",
      "Worked in a professional Agile workflow for the first time outside school: managed work items in Azure DevOps, submitted pull requests for code review, and met sprint deadlines",
      "Worked in a Docker-based development environment and observed .NET Aspire orchestration, learning how distributed systems are set up and run locally in an enterprise codebase",
      "Worked across a 14-project Clean Architecture solution (Api, Client, Core, Infrastructure, Shared, Test, and Tools layers), learning how enterprise codebases separate concerns compared to the single-project apps built in school"
    ],
    images: ["/images/BFTS1.webp"],
    useContain: true,
    link: null,
    isPrivate: true,
  },
  {
    title: "Blackfort Internal Projects - Human Milk Bank Project & BF Website Revamp",
    category: "blackfort",
    role: "Software Engineer Intern (Full-Stack) · Blackfort Consulting PH",
    period: "April - May 2026",
    tech: ["ASP.NET Core", "Blazor WebAssembly", "MediatR (CQRS)", "Entity Framework Core", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP", "GraphQL", "Strapi v5", "Azure DevOps"],
    highlights: [
      "Resolved bug tickets on HMBITS (Human Milk Bank Information Tracking System), a healthcare platform that manages donor milk from registration and serological clearance through pasteurization, barcode-labeled inventory, and neonatal dispensing. It runs on Blazor WebAssembly and ASP.NET Core 8 with CQRS and MediatR, and supports both MySQL and SQL Server through Entity Framework Core",
      "Worked in a multi-project healthcare codebase with audit trails across the Web API and Identity Server, multi-bank role-based access control enforced through custom policy handlers, and ZPL barcode label printing to Zebra printers from a cloud environment",
      "Built the CMS content for the BF Website Revamp about page in a Next.js and TypeScript frontend connected to Strapi 5 through GraphQL, with TypeScript types generated by graphql-codegen. Page sections are Strapi dynamic zones, so editors can reorder content blocks without touching code",
      "Learned a production GraphQL and Strapi codegen pipeline, with draft and preview mode wired to Strapi's live editing signal, and a component structure that separates full page blocks from reusable element-level components across all site pages"
    ],
    images: ["/images/BFIS1.webp"],
    useContain: true,
    link: null,
    isPrivate: true,
  },
  {
    title: "Star Coloroof - Roofing Products E-Commerce Platform",
    category: "school",
    role: "Full-Stack Developer",
    period: "Dec 2025",
    tech: ["ReactJS", "React Router v7", "Tailwind CSS", "Framer Motion", "Axios", "Node.js", "Express", "Nodemailer", "GitHub"],
    highlights: [
      "Built a multi-page React application for a real construction materials supplier, defended as an academic final requirement, with full client-side routing using React Router v7, implementing protected admin routes with a custom AuthContext, useContext, and ProtectedRoute pattern that redirects unauthenticated users back to their intended destination after login",
      "Applied core React patterns throughout including useState for local UI state, useEffect with cleanup functions for event listeners and timers, useRef for click-outside modal detection, lifting state up between parent and child components, and controlled form inputs with inline validation",
      "Built a product catalog with real-time search, multi-select category filtering, a detail modal with scroll lock and keyboard close, and parallel data fetching using Promise.all to avoid sequential waterfall requests",
      "Connected the frontend to three Node.js servers handling REST data (JSON Server), email delivery (Nodemailer with HTML templates), and image uploads (Multer with MIME validation), integrating all three via Axios"
    ],
    images: ["/images/STRS1.webp"],
    useContain: true,
    link: null,
    github: "https://github.com/npsangco/Coloroof-App",
    isPrivate: false,
  },
  {
    title: "Barangay 24/7 - Digital Barangay Management Platform",
    category: "school",
    role: "Full-Stack Developer",
    period: "Dec 2025",
    tech: ["Laravel", "Bootstrap", "MySQL", "DigitalOcean", "GitHub"],
    highlights: [
      "Built a role-based access control system with three user tiers (admin, employee, resident) using Laravel middleware and route grouping, applying authentication and authorization patterns in a real multi-user application context",
      "Designed and managed database layer using Laravel migrations, Eloquent ORM, and seeders across 7 models and 15 migrations, implementing soft deletes for record archiving and relational data modeling for a government use case",
      "Containerized the application with Docker and deployed to DigitalOcean App Platform with a managed MySQL 8 database and auto-deploy on push to main"
    ],
    images: ["/images/BRGS1.webp", "/images/BRGS2.webp"],
    useContain: true,
    link: null,
    github: "https://github.com/npsangco/barangay247",
    isPrivate: false,
  },
  {
    title: "HR Payroll Management System - FAST Laboratories",
    category: "school",
    role: "Front-End Developer & Software QA · Software Engineering Final Requirement",
    period: "Sep 2024 - May 2025",
    tech: ["AngularJS", "HTML5", "CSS", "ASP.NET MVC", "MySQL", "GitHub"],
    highlights: [
      "Built and defended the payroll management interface as a Software Engineering final requirement for a real company client (FAST Laboratories), developing employee record views, salary display modules, and payslip report screens using AngularJS and ASP.NET MVC, directly addressing the client's critical HR issues including inconsistent records, salary miscalculations, and processing delays",
      "Designed entity-relationship diagrams and class diagrams during the system planning phase, translating business requirements into a structured data model before development",
      "Conducted manual QA testing across payroll workflows, validating that UI outputs correctly reflected statutory deduction computations for SSS and PhilHealth, and tracked identified bugs through to resolution",
      "Developed payroll report generation views and ensured accurate data presentation across employee records and salary summaries"
    ],
    images: ["/images/FSTS1.webp"],
    useContain: true,
    link: null,
    isPrivate: true,
  },
  {
    title: "Mobile App Collection - Flutter Course",
    category: "school",
    useContain: true,
    role: "Mobile App Developer",
    period: "2026",
    tech: ["Flutter", "Dart"],
    highlights: [
      "Built multiple Flutter mobile applications throughout a semester of mobile development coursework, applying core Dart and Flutter fundamentals including widgets, Scaffold, layouts, and navigation across recreations of real-world app interfaces"
    ],
    images: ["/images/FLTS1.webp"],
    link: null,
    isPrivate: false,
  },
  {
    title: "Viva La Vigan - Tourism & Cultural Heritage Platform",
    category: "school",
    role: "Full-Stack Developer",
    period: "2024",
    tech: ["C#", "ASP.NET MVC", "AngularJS", "Materialize CSS", "Entity Framework", "MySQL", "GitHub"],
    highlights: [
      "Built a multi-role blogging and content management platform using ASP.NET MVC and AngularJS, with three access tiers (User, Writer, Admin) each routed to their own dashboard, views, and business logic, with Materialize CSS for the responsive UI",
      "Designed the data layer using Entity Framework Code-First with segregated DbContexts per domain (users, blogs, comments) and kept data responsibilities separated across bounded contexts",
      "Implemented status-based authentication where accounts cycle through pending, approved, and rejected states, with a role escalation flow that locks writer applicants in a pending state until processed through an admin moderation queue",
      "Built full CRUD operations for blog posts and user management across both the ASP.NET MVC backend and the AngularJS frontend, writing the services, controllers, and async HTTP calls that connect the client to the server without full page refreshes"
    ],
    images: ["/images/VLVS1.webp"],
    useContain: true,
    link: null,
    isPrivate: true,
  },
  {
    title: "Webinar Platform UX Testing & Feedback",
    category: "freelance",
    role: "Software QA & Product Tester  · Freelance (Upwork)",
    period: "May-June 2026",
    tech: ["Software QA", "Software Testing"],
    highlights: [
      "Tested a private-label jewelry dropshipping platform end-to-end, evaluating the store setup flow, branding asset generation, product catalog management, and Shopify integration for automated order fulfillment",
      "Evaluated a browser-based webinar platform across all available modes and features including hosting, engagement tools, and audience interaction, delivering structured written feedback on usability, pain points, and improvement suggestions",
      "Produced screen-recorded proof-of-testing sessions and written deliverables for two separate client platforms, documenting real user experience with actionable insights for each product team"
    ],
    images: ["/images/ST1.webp", "/images/ST.webp"],
    link: null,
    isPrivate: false,
  },
  {
    title: "Mobile App Collection - Android Development Course",
    category: "school",
    role: "Mobile App Developer",
    period: "2024",
    tech: ["Android Studio", "Kotlin", "XML Layouts"],
    highlights: [
      "Built multiple Android applications in Kotlin using Android Studio throughout a semester of mobile development coursework, recreating responsive UI patterns from popular apps",
      "Applied Android fundamentals including XML layouts, responsive grid-based content browsing, visual navigation, and user profile management across multiple hands-on laboratory exercises"
    ],
    images: ["/images/ANDS1.webp"],
    useContain: true,
    link: null,
    github: "https://github.com/ItsyBinsy/MyAndroidLayouts",
    isPrivate: false,
  },
  {
    title: "ExperienceMIMAROPA - Regional Tourism Platform",
    category: "school",
    role: "Front-End Developer & Software QA",
    period: "2023",
    tech: ["HTML5", "CSS", "JavaScript", "Bootstrap", "MySQL"],
    highlights: [
      "One of the earlier projects that shaped a full-stack approach, applying HTML5, CSS, JavaScript, Bootstrap, and MySQL end-to-end across responsive layouts, dynamic content, role-based access control (User, Writer, Admin), and database-backed user authentication",
      "Collaborated in a team setting for a defended academic project, coordinating across members and delivering a working product under real academic pressure",
      "Performed manual QA across all pages, catching UI inconsistencies and broken flows before the project defense"
    ],
    images: ["/images/EMPS1.webp"],
    useContain: true,
    link: null,
    isPrivate: true,
  },
];

// Certifications Section Data
export const certificationsData = [
  {
    name: "PhilNITS Information Technology Passport (IP) Certification",
    issuer: "PhilNITS",
    date: "Nov 2025",
    badge: "/images/PHILNITS.webp",
    preview: "/images/PHILNITS.webp",
    link: "#"
  },
  {
    name: "CSS Essentials",
    issuer: "Cisco",
    date: "Oct 2025",
    badge: "/images/CSS.webp",
    preview: "/images/CSS.webp",
    link: "#"
  },
  {
    name: "Career Essentials in Generative AI by Microsoft and LinkedIn",
    issuer: "Microsoft",
    date: "Sep 2025",
    badge: "/images/AI.webp",
    preview: "/images/AI.webp",
    link: "#"
  },
  {
    name: "HTML Essentials",
    issuer: "Cisco",
    date: "Sep 2025",
    badge: "/images/HTML.webp",
    preview: "/images/HTML.webp",
    link: "#"
  },
  {
    name: "Certificate of Appreciation – HR Information and Payroll System",
    issuer: "First Analytical Services and Technical Cooperative",
    date: "May 2025",
    badge: "/images/FASTCERT.webp",
    preview: "/images/FASTCERT.webp",
    link: "#"
  },
  {
    name: "JavaScript Essentials 1",
    issuer: "Cisco",
    date: "Dec 2023",
    badge: "/images/JS.webp",
    preview: "/images/JS.webp",
    link: "#"
  },
  {
    name: "CompTIA IT Fundamentals+ (ITF+) Certification",
    issuer: "CompTIA",
    date: "May 2023",
    badge: "/images/ITF.webp",
    preview: "/images/ITF.webp",
    link: "#"
  },
];

// Contact Section Data
export const contactData = {
  title: "Contact Me",
  subtitle: "Your success is one conversation away.",
  methods: [
    {
      type: "email",
      icon: "SiGmail",
      label: "Email",
      value: "vincecvviana@gmail.com",
      link: "https://mail.google.com/mail/?view=cm&to=vincecvviana@gmail.com",
      buttonText: "Send Email",
    },
    {
      type: "linkedin",
      icon: "RiLinkedinLine",
      label: "LinkedIn",
      value: "linkedin.com/in/vincecvv",
      link: "https://www.linkedin.com/in/vincecvv/",
      buttonText: "Connect",
    },
  ],
};

// Projects grouped for the list views. The order inside a group follows projectsData,
// which still decides what the home page features.
export const projectGroups = projectCategories
  .map(c => ({ ...c, projects: projectsData.filter(p => p.category === c.id) }))
  .filter(g => g.projects.length);
