import type { Project } from "@/types/project";

/*
 * Real Codevera client work. Client names are withheld under NDA.
 * `technologies` lists platform types; replace them with the actual stack
 * (e.g. "Laravel", "React", "Flutter") when you are happy to publish it.
 * Add `results` only with numbers you can stand behind.
 */

const photo = (src: string, alt: string) => ({ src, alt, width: 1600, height: 1067 });

export const projects: readonly Project[] = [
  {
    slug: "sales-crm-lead-distribution",
    status: "published",
    title: "Sales CRM with Automatic Lead Distribution",
    projectType: "Client project",
    clientName: null,
    clientPublishable: false,
    industry: "Real Estate Sales",
    shortDescription:
      "A complete sales CRM where new leads land automatically, get assigned to the right salesperson, and are tracked through follow-ups and bookings to a closed deal.",
    overview: [
      "The client's sales team was losing leads between spreadsheets, inboxes and phone notes. Nobody could say who was handling a lead, when it was last contacted, or why a deal went cold.",
      "We designed and built a full CRM around how their team actually sells. Leads arrive in the system automatically, are distributed to agents by clear rules, and every call, follow-up and booking is recorded in one place. Agents also get a mobile app so they can work leads on the go.",
    ],
    problem:
      "Leads came from several sources and were shared manually, so some were contacted twice and others never. Follow-ups depended on memory, and managers had no live view of the pipeline or of each agent's workload.",
    requirements: [
      "Capture leads automatically from website forms and campaign sources, with no copy-pasting.",
      "Distribute new leads fairly and instantly to available sales agents.",
      "Remind agents about follow-ups so no lead is forgotten.",
      "Manage bookings and appointments linked to each lead.",
      "Give managers a clear view of the pipeline and team activity.",
      "Let agents work from their phones as well as the desktop.",
    ],
    solution:
      "A web-based CRM with an admin panel for managers and a focused workspace for agents. Incoming leads are captured automatically, de-duplicated, and assigned by distribution rules. Each lead has a full timeline of calls, notes, follow-ups and bookings, and a companion mobile app keeps agents in sync wherever they are.",
    features: [
      { title: "Automatic lead capture", description: "Leads from web forms and campaigns land in the CRM in real time, with source tracking." },
      { title: "Smart lead distribution", description: "New leads are assigned to agents automatically by rules such as round-robin, availability or team." },
      { title: "Follow-up reminders", description: "Scheduled follow-ups with reminders, so every lead gets contacted on time." },
      { title: "Bookings & appointments", description: "Book meetings, visits or calls directly from a lead and see them on a shared calendar." },
      { title: "Sales pipeline", description: "Move leads through clear stages from new to won or lost, with the full history on one screen." },
      { title: "Roles & permissions", description: "Separate access for admins, managers and agents, so everyone sees what they need." },
      { title: "Manager dashboard", description: "Live overview of new leads, pending follow-ups, bookings and each agent's workload." },
      { title: "Call analytics", description: "Calls made, picked up, missed and talk time per agent, including calls to numbers not yet in the CRM." },
      { title: "Untouched lead alerts", description: "See leads that were never called, opened or worked, so none go cold." },
      { title: "Revenue targets", description: "Set targets per agent and team and track achieved value in real time." },
      { title: "Daily activity reports", description: "Each agent's daily calls, follow-ups and progress in one report for managers." },
      { title: "Mobile app for agents", description: "Agents receive leads, log calls and update follow-ups from their phone." },
    ],
    technologies: ["Web application", "Admin panel", "Android & iOS app", "REST API"],
    process: [
      { title: "Workflow mapping", description: "Sat with the sales team to map how leads move from first contact to closed deal." },
      { title: "UX design", description: "Designed separate, simple screens for agents and managers before development started." },
      { title: "Iterative build", description: "Delivered lead capture and distribution first, then follow-ups, bookings, reporting and the app." },
      { title: "Rollout & training", description: "Moved the team onto the new system and refined rules based on real usage." },
    ],
    heroImage: { src: "/images/projects/crm-dashboard.png", alt: "CRM dashboard showing today's leads, unread leads, follow-ups and quick actions", width: 1346, height: 603 },
    screenshots: [
      { src: "/images/projects/crm-dashboard.png", alt: "Manager dashboard: auto-landed leads, today's assigned leads, unread leads and follow-ups at a glance", width: 1346, height: 603 },
      { src: "/images/projects/crm-call-analytics.png", alt: "Call analytics: talk time, calls made, picked up, connected calls and target progress", width: 1041, height: 495 },
      { src: "/images/projects/crm-call-chart.png", alt: "Agent comparison chart of average talk time per connected call (names hidden)", width: 1035, height: 462 },
      { src: "/images/projects/crm-login.png", alt: "Agent sign-in screen with a live sales focus board of assigned leads and next follow-ups", width: 1003, height: 590 },
    ],
    challenges: [
      { title: "Fair distribution", description: "Assignment rules had to stay fair when agents were busy, offline or on leave." },
      { title: "Duplicate leads", description: "The same person could enquire through several channels, so duplicates are detected and merged." },
      { title: "Adoption by the team", description: "The agent screens were kept deliberately simple so the team would use the CRM every day." },
    ],
    results: [],
    relatedServices: [
      { name: "CRM Development", href: "/services/crm-development" },
      { name: "Custom Software", href: "/services/custom-software-development" },
      { name: "Mobile App Development", href: "/services/mobile-app-development" },
    ],
    seo: {
      title: "Sales CRM with Automatic Lead Distribution - Case Study",
      description:
        "How Codevera built a real estate sales CRM with automatic lead capture, lead distribution, follow-ups, call analytics, revenue targets and a mobile app for agents.",
    },
  },
  {
    slug: "hrm-system",
    status: "published",
    title: "HR Management System (HRM)",
    projectType: "Client project",
    clientName: null,
    clientPublishable: false,
    industry: "Human Resources",
    shortDescription:
      "A complete HR management system, designed and built from scratch, that brings employee records, attendance, leave and approvals into one place.",
    overview: [
      "HR work at the client was spread across paper forms, spreadsheets and chat messages. Simple questions, such as how many leave days someone had left, took far too long to answer.",
      "We designed the full HRM experience, from information architecture and user flows to the final interface, and built it as a web system with a companion mobile app for employees.",
    ],
    problem:
      "Employee data, attendance and leave requests lived in different places, approvals were slow, and employees had to ask HR for every small piece of information.",
    requirements: [
      "One secure place for employee profiles and documents.",
      "Attendance tracking and leave requests with approval workflows.",
      "Self-service for employees, so HR is not the bottleneck.",
      "Different access levels for HR, managers and employees.",
      "A mobile app for everyday employee actions.",
    ],
    solution:
      "A role-based HRM web system with an HR dashboard, manager approvals and an employee self-service portal, plus a mobile app for checking in, applying for leave and viewing personal records.",
    features: [
      { title: "Employee records", description: "Profiles, departments, designations and documents in one organised directory." },
      { title: "Attendance tracking", description: "Daily attendance with clear monthly views for HR and managers." },
      { title: "Leave management", description: "Leave requests, balances and multi-step approvals without paperwork." },
      { title: "Employee self-service", description: "Employees view their own records, balances and request history." },
      { title: "HR dashboard", description: "A quick view of headcount, who is on leave today and pending approvals." },
      { title: "Mobile app", description: "Employees handle everyday HR tasks from their phone." },
    ],
    technologies: ["Web application", "UI/UX design", "Android & iOS app", "Role-based access"],
    process: [
      { title: "Discovery", description: "Mapped HR policies, approval chains and the questions HR answered most often." },
      { title: "Complete UI/UX design", description: "Designed every flow and screen for HR, managers and employees." },
      { title: "Development", description: "Built the system module by module, starting with employee records and leave." },
      { title: "Launch", description: "Imported existing employee data and rolled the system out to staff." },
    ],
    heroImage: { src: "/images/projects/hrm-login.png", alt: "HRM workspace sign-in screen designed by Codevera", width: 1263, height: 581 },
    screenshots: [
      { src: "/images/projects/hrm-login.png", alt: "HRM portal sign-in screen with the workforce platform branding we designed", width: 1263, height: 581 },
    ],
    challenges: [
      { title: "Flexible policies", description: "Leave types and approval chains differ between departments, so they are configurable." },
      { title: "Sensitive data", description: "Personal employee information is protected by strict role-based access." },
      { title: "Non-technical users", description: "Screens were designed so that every employee can use them without training." },
    ],
    results: [],
    relatedServices: [
      { name: "Custom Software", href: "/services/custom-software-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "ERP Development", href: "/services/erp-development" },
    ],
    seo: {
      title: "HR Management System (HRM) - Case Study",
      description:
        "A complete HRM system designed and developed by Codevera: employee records, attendance, leave management, approvals, self-service and a mobile app.",
    },
  },
  {
    slug: "news-website",
    status: "published",
    title: "News & Media Website",
    projectType: "Client project",
    clientName: null,
    clientPublishable: false,
    industry: "News & Media",
    shortDescription:
      "A fast, SEO-friendly news website with an easy publishing workflow for editors and a mobile app for readers.",
    overview: [
      "A news publisher needed a website that loads quickly, ranks well in search, and lets their editorial team publish stories in minutes.",
      "We built a news platform with category-based navigation, a simple editor workflow and space for advertising, plus a mobile app so readers can follow the latest stories on their phones.",
    ],
    problem:
      "Publishing was slow, pages loaded poorly on mobile, and the site was not set up to compete in search results or to support advertising revenue.",
    requirements: [
      "Fast page loads on mobile and desktop.",
      "Easy publishing for editors and reporters.",
      "Search-engine-friendly article pages.",
      "Categories, tags and highlighted breaking news.",
      "Advertising placements.",
      "A mobile app for readers.",
    ],
    solution:
      "A news website with an editorial admin panel, structured categories, SEO-ready article templates and ad slots, connected to a reader app that shows the same content.",
    features: [
      { title: "Editorial dashboard", description: "Editors write, schedule and publish stories with images in a few clicks." },
      { title: "Categories & tags", description: "Organised sections so readers find related news quickly." },
      { title: "Breaking news", description: "Highlight urgent stories on the home page." },
      { title: "SEO-ready articles", description: "Clean URLs, metadata and fast pages that search engines understand." },
      { title: "Ad placements", description: "Dedicated advertising spaces to support the publisher's revenue." },
      { title: "Reader mobile app", description: "The latest news on Android and iOS." },
    ],
    technologies: ["News website", "CMS / admin panel", "Android & iOS app", "SEO"],
    process: [
      { title: "Planning", description: "Defined sections, the editorial workflow and ad positions with the publisher." },
      { title: "Design", description: "Designed a readable, mobile-first layout for articles and section pages." },
      { title: "Build & launch", description: "Developed the site and app, migrated content and went live." },
    ],
    heroImage: photo("/images/projects/news-website.jpg", "Person reading a newspaper next to a laptop showing a news site"),
    screenshots: [],
    challenges: [
      { title: "Speed with lots of images", description: "Image-heavy pages are optimised so stories still load quickly on mobile data." },
      { title: "Publishing under pressure", description: "Editors can publish breaking news in minutes without technical help." },
    ],
    results: [],
    relatedServices: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "Mobile App Development", href: "/services/mobile-app-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
    ],
    seo: {
      title: "News & Media Website and App - Case Study",
      description:
        "A fast, SEO-friendly news website with an editorial dashboard, categories, breaking news, ad placements and a reader mobile app, built by Codevera.",
    },
  },
  {
    slug: "job-portal",
    status: "published",
    title: "Job Posting Portal",
    projectType: "Client project",
    clientName: null,
    clientPublishable: false,
    industry: "Recruitment",
    shortDescription:
      "A job portal where employers post vacancies and candidates search, apply and track their applications, on the web and in a mobile app.",
    overview: [
      "The client wanted to connect employers and job seekers on a platform that is simple for both sides.",
      "We built a two-sided job portal: employers create company profiles and post jobs, and candidates build profiles, upload CVs and apply in a few taps.",
    ],
    problem:
      "Jobs were shared through social media posts and messages, which made it hard for candidates to find relevant roles and hard for employers to manage applicants.",
    requirements: [
      "Employer accounts with job posting and applicant management.",
      "Candidate profiles with CV upload.",
      "Job search with filters such as category, location and type.",
      "Application tracking for both employers and candidates.",
      "An admin panel to moderate jobs and users.",
      "A mobile app for job seekers.",
    ],
    solution:
      "A web portal with separate employer and candidate dashboards, a searchable job board, application tracking and an admin panel, together with a mobile app for candidates.",
    features: [
      { title: "Job posting", description: "Employers publish and manage vacancies from their own dashboard." },
      { title: "Candidate profiles & CVs", description: "Job seekers create a profile once and apply to many jobs." },
      { title: "Search & filters", description: "Find jobs by category, location, job type and more." },
      { title: "Application tracking", description: "Employers shortlist applicants; candidates see the status of each application." },
      { title: "Admin moderation", description: "The platform owner approves jobs and manages users." },
      { title: "Mobile app", description: "Browse and apply for jobs on Android and iOS." },
    ],
    technologies: ["Web portal", "Employer & candidate dashboards", "Android & iOS app", "Admin panel"],
    process: [
      { title: "User journeys", description: "Mapped separate journeys for employers, candidates and the admin." },
      { title: "Design", description: "Designed clear job listings and a short application flow." },
      { title: "Build & launch", description: "Developed the portal and app and launched with the first employers." },
    ],
    heroImage: photo("/images/projects/job-portal.jpg", "Person reviewing a printed CV at a desk with a laptop"),
    screenshots: [],
    challenges: [
      { title: "Two kinds of users", description: "Employers and candidates need different tools, so each gets their own dashboard." },
      { title: "Quality listings", description: "Moderation tools keep spam and duplicate jobs off the board." },
    ],
    results: [],
    relatedServices: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "SaaS Development", href: "/services/saas-development" },
      { name: "Mobile App Development", href: "/services/mobile-app-development" },
    ],
    seo: {
      title: "Job Posting Portal and App - Case Study",
      description:
        "A job portal built by Codevera with employer job posting, candidate profiles and CV upload, search filters, application tracking, admin moderation and a mobile app.",
    },
  },
  {
    slug: "online-file-converter",
    status: "published",
    title: "Online File Converter",
    projectType: "Client project",
    clientName: null,
    clientPublishable: false,
    industry: "Productivity Tools",
    shortDescription:
      "A simple online tool that converts documents and images between popular formats in seconds, right in the browser.",
    overview: [
      "The client wanted a fast, no-signup tool that lets anyone convert files, such as PDF to Word or images to PDF, without installing software.",
      "We built a clean converter with drag-and-drop upload, quick processing and automatic clean-up of uploaded files.",
    ],
    problem:
      "Most converter sites are slow, cluttered and unclear about what happens to uploaded files. The client wanted a faster, more trustworthy alternative.",
    requirements: [
      "Convert between common document and image formats.",
      "Drag-and-drop upload that works on mobile and desktop.",
      "Fast processing with clear progress.",
      "Automatic deletion of files after conversion, for privacy.",
      "Pages for each conversion type that rank in search.",
    ],
    solution:
      "A lightweight web tool with a dedicated page for each conversion type, server-side processing, and an automatic clean-up routine for uploaded and converted files.",
    features: [
      { title: "Multiple formats", description: "Conversions between popular formats such as PDF, Word and images." },
      { title: "Drag & drop", description: "Upload by dragging files or picking them from your phone." },
      { title: "Fast processing", description: "Clear progress and quick downloads." },
      { title: "Privacy by design", description: "Files are deleted automatically after conversion." },
      { title: "SEO landing pages", description: "A page for each conversion type to attract search traffic." },
    ],
    technologies: ["Web application", "File processing", "SEO"],
    process: [
      { title: "Scope", description: "Chose the most-searched conversion types for the first release." },
      { title: "Build", description: "Developed the conversion engine and a simple, fast interface." },
      { title: "Launch", description: "Released the tool and added conversion pages over time." },
    ],
    heroImage: photo("/images/projects/file-converter.jpg", "Person handing over paper documents in an office"),
    screenshots: [],
    challenges: [
      { title: "Large files", description: "Uploads and processing handle large files without timing out." },
      { title: "Trust", description: "Clear messaging and automatic deletion reassure users about their files." },
    ],
    results: [],
    relatedServices: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "SaaS Development", href: "/services/saas-development" },
      { name: "Custom Software", href: "/services/custom-software-development" },
    ],
    seo: {
      title: "Online File Converter Tool - Case Study",
      description:
        "An online file converter built by Codevera: drag-and-drop upload, fast document and image conversion, automatic file deletion and SEO landing pages.",
    },
  },
  {
    slug: "wordpress-websites",
    status: "published",
    title: "WordPress Websites for Businesses",
    projectType: "Client project",
    clientName: null,
    clientPublishable: false,
    industry: "Multiple industries",
    shortDescription:
      "Many WordPress websites and online stores for businesses that want a professional site they can update themselves.",
    overview: [
      "Alongside custom software, we have built a large number of WordPress websites for businesses of different sizes and industries.",
      "Each site is set up so the owner can edit pages, posts and products without a developer, while staying fast, secure and search-friendly.",
    ],
    problem:
      "Small and growing businesses need a professional online presence quickly and on a sensible budget, without being locked in to a developer for every text change.",
    requirements: [
      "Professional, mobile-friendly design matched to the brand.",
      "Easy editing for non-technical owners.",
      "Online selling where needed.",
      "Good page speed and on-page SEO.",
      "Contact forms and WhatsApp/lead capture.",
    ],
    solution:
      "Custom-designed WordPress websites, with WooCommerce for online stores, set up with performance, security and SEO best practices and handed over with training.",
    features: [
      { title: "Custom design", description: "Layouts designed around each brand rather than an off-the-shelf look." },
      { title: "Easy to edit", description: "Owners update pages, blogs and products themselves." },
      { title: "WooCommerce stores", description: "Product catalogues, cart, checkout and payment integration." },
      { title: "Speed & SEO", description: "Optimised images, caching and on-page SEO setup." },
      { title: "Lead capture", description: "Contact forms, WhatsApp buttons and enquiry tracking." },
      { title: "Training & handover", description: "Owners learn to manage their site after launch." },
    ],
    technologies: ["WordPress", "WooCommerce", "Custom themes", "SEO"],
    process: [
      { title: "Brief", description: "Understand the business, audience and pages needed." },
      { title: "Design & build", description: "Design, develop and fill the site with content." },
      { title: "Launch & handover", description: "Go live, then train the owner to manage the site." },
    ],
    heroImage: photo("/images/projects/wordpress-websites.jpg", "WordPress dashboard showing the add plugins screen"),
    screenshots: [],
    challenges: [
      { title: "Speed with plugins", description: "Plugins are chosen carefully to keep sites fast and secure." },
      { title: "Owner-friendly editing", description: "Content is structured so owners can edit without breaking the design." },
    ],
    results: [],
    relatedServices: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
    ],
    seo: {
      title: "WordPress Website Development - Projects",
      description:
        "Codevera has built many WordPress websites and WooCommerce stores for businesses: custom design, easy editing, speed and SEO optimisation, and training.",
    },
  },
];
