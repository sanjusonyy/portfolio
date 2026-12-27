/**
 * config.js — Master Configuration for Sanjeev Kumar's Portfolio
 * Stored in window.CONFIG so copy and data remain strictly decoupled
 * from presentation and engine logic.
 */

window.CONFIG = {
  /* ── 1. Professional Identity ─────────────────────────────────────── */
  IDENTITY: {
    fullName: "Sanjeev Kumar",
    firstName: "Sanjeev",
    title: "Performance Marketing Manager",
    positioning: "Performance Marketing | Google Ads | GA4 | SEO | E-commerce | Digital Growth",
    location: "New Delhi, India",
    email: "sanjusonyy@gmail.com",
    phone: "+91 8178440551",
    linkedin: "https://www.linkedin.com/in/sanjeevkumar-odmm",
    linkedinDisplay: "linkedin.com/in/sanjeevkumar-odmm",
    experienceYears: "10+ years",
    tagline: "I turn marketing data into measurable business growth.",
    alternativeStatement: "Driving Digital Growth Through Data, Strategy & Performance.",
    resumePdf: "media/resume.pdf"
  },

  /* ── 2. Brand & Colors ────────────────────────────────────────────── */
  THEME: {
    bg: "#000000",
    textPrimary: "#F5EFE7",
    textSecondary: "#A39B91",
    accent: "#FF9A4D", // Warm Amber
    accentGlow: "rgba(255, 154, 77, 0.25)",
    glassBg: "rgba(16, 12, 9, 0.62)",
    glassBorder: "rgba(255, 154, 77, 0.18)",
    fontHeading: "'Anton', sans-serif",
    fontBody: "'Inter', sans-serif"
  },

  /* ── 3. Film Metadata & Scroll Timing ─────────────────────────────── */
  FILM: {
    duration: 22.29, // Total film duration in seconds
    lerpFactor: 0.16,
    seekThreshold: 0.02,
    
    /**
     * Accurate Timing Table derived from master video inspection:
     * - Clip 1 (0.00 - 3.67s): Turns and smiles (Home / Intro)
     * - Clip 2 (3.67 - 7.34s): Walks to close-up and smiles (About)
     * - Clip 3 (7.34 - 11.01s): Sits down into chair (Experience)
     * - Clip 4 (11.01 - 14.68s): Desk slides in, typing on laptop (Work)
     * - Clip 5 (14.68 - 18.35s): Stands up and walks toward left (Skills)
     * - Clip 6 (18.35 - 22.29s): Pulls down screen (Resume) & Waves (Contact)
     */
    segments: [
      // ── HERO (Clip 1) ──
      { t: [0.00, 2.40],  h: 1.0, id: "hero",       label: "Home" },
      { t: [2.40, 2.40],  h: 1.4, isHold: true },   // Hold: character finishes turning, faces camera smiling
      { t: [2.40, 3.67],  h: 0.5 },

      // ── ABOUT (Clip 2) ──
      { t: [3.67, 5.80],  h: 1.0, id: "about",      label: "About" },
      { t: [5.80, 5.80],  h: 2.0, isHold: true },   // Hold: reaches close-up and holds bright smile
      { t: [5.80, 7.34],  h: 0.5 },

      // ── EXPERIENCE (Clip 3) ──
      { t: [7.34, 9.80],  h: 1.0, id: "experience", label: "Experience" },
      { t: [9.80, 9.80],  h: 2.6, isHold: true },   // Hold: seated on white chair, 7-job timeline active
      { t: [9.80, 11.01], h: 0.5 },

      // ── WORK (Clip 4) ──
      { t: [11.01, 12.80],h: 1.0, id: "work",       label: "Work" },
      { t: [12.80, 12.80],h: 2.8, isHold: true },   // Hold: desk stops, typing on laptop, projects displayed
      { t: [12.80, 14.68],h: 0.5 },

      // ── SKILLS (Clip 5) ──
      { t: [14.68, 17.00],h: 1.0, id: "skills",     label: "Skills" },
      { t: [17.00, 17.00],h: 2.2, isHold: true },   // Hold: character walks toward left, skill chips float in
      { t: [17.00, 18.35],h: 0.5 },

      // ── RÉSUMÉ (Clip 6 part 1) ──
      { t: [18.35, 19.60],h: 1.0, id: "resume",     label: "Résumé" },
      { t: [19.60, 19.60],h: 2.0, isHold: true },   // Hold: hands pull down imaginary screen, resume card drops

      // ── CONTACT (Clip 6 part 2) ──
      { t: [19.60, 21.20],h: 0.8, id: "contact",    label: "Contact" },
      { t: [21.20, 21.20],h: 2.0, isHold: true },   // Hold: character waves right hand with amber border frame
      { t: [21.20, 22.29],h: 0.4 }
    ],

    // Stage shift keyframes (desktop translateX in vw)
    stageShifts: [
      { time: 0.0,   shift: 18 },  // Right of hero text
      { time: 2.4,   shift: 18 },
      { time: 3.67,  shift: 16 },  // Right of about text
      { time: 5.8,   shift: 16 },
      { time: 7.34,  shift: -14 }, // Sits on left, timeline on right
      { time: 9.8,   shift: -14 },
      { time: 11.01, shift: 16 },  // Desk on right, case studies on left
      { time: 12.8,  shift: 16 },
      { time: 14.68, shift: -16 }, // Walks towards left, skills on right
      { time: 17.0,  shift: -16 },
      { time: 18.35, shift: 0 },   // Centered for resume pull-down & wave
      { time: 22.29, shift: 0 }
    ]
  },

  /* ── 4. About Section ─────────────────────────────────────────────── */
  ABOUT: {
    heading: "ABOUT ME",
    mainTitle: "I BUILD DIGITAL GROWTH THAT DELIVERS RESULTS.",
    introParagraphs: [
      "I am a Performance Marketing professional with 10+ years of experience in digital advertising, search engine optimisation, marketing analytics and e-commerce.",
      "I specialise in planning and managing performance-driven campaigns across Google Ads and Meta Ads, improving organic search visibility, implementing advanced conversion tracking and analysing customer journeys to identify opportunities for business growth.",
      "My approach combines strategic thinking, creative execution and data-driven decision-making. I focus not just on generating leads, but on understanding lead quality, acquisition costs and actual business revenue.",
      "I have worked across multiple industries, including serviced offices, real estate, healthcare, beauty and e-commerce.",
      "I am currently exploring marketing automation and AI-powered marketing tools."
    ],
    stats: [
      { value: "10+",   label: "Years of Digital Marketing Experience" },
      { value: "7",     label: "Delhi NCR Business Locations Managed" },
      { value: "2,900+",label: "CRM Leads Analysed" }
    ],
    statement: "From campaign strategy to conversion tracking, I believe every marketing decision should be backed by data."
  },

  /* ── 5. Professional Experience (7 entries reverse chronological) ─── */
  EXPERIENCE: [
    {
      role: "Online Marketing Manager",
      company: "Avanta Business Centre Pvt Ltd",
      location: "New Delhi",
      period: "May 2023 – Present",
      achievements: [
        "Manage Google Ads campaigns across seven Delhi NCR business centre locations.",
        "Manage 12 active Search and Performance Max campaigns with a combined daily budget of approximately ₹11,300.",
        "Audited the advertising account and identified approximately ₹2.5 lakh in wasted advertising spend.",
        "Restructured the account by consolidating campaigns from 12 to 7 based on cost-per-lead performance.",
        "Analysed campaign performance across locations and advertising formats.",
        "In one 46-day period, the account generated 170 form leads from ₹4.7 lakh in advertising spend.",
        "Connaught Place Search campaigns achieved a 12.6% CTR and ₹1,805 cost per lead.",
        "Eros Tower Performance Max achieved ₹1,092 cost per lead.",
        "Analysed more than 2,900 CRM leads and 600+ opportunities across a full year.",
        "Identified that the Google PPC channel generated the highest lead volume, while the sales hotline contributed 75% of revenue.",
        "Implemented JSON-LD structured data across the website.",
        "Rebuilt blog and location pages for traditional search and AI answer engines.",
        "Build conversion-focused landing pages using HTML and CSS.",
        "Manage the marketing team and report campaign performance to leadership for budget decisions."
      ]
    },
    {
      role: "Digital Marketing Specialist",
      company: "Poppy Seed Communication Pvt Ltd",
      location: "Delhi",
      period: "October 2021 – May 2023",
      achievements: [
        "Led a team of PPC executives managing Google Ads and Facebook Ads for multiple clients.",
        "Managed end-to-end lead generation campaigns for real estate and healthcare clients.",
        "Planned landing pages and coordinated with developers.",
        "Managed e-commerce advertisements, marketplace listings and Shopify stores.",
        "Improved keyword relevance, on-page SEO and website branding."
      ]
    },
    {
      role: "Digital Marketing Specialist",
      company: "Berkowits Hair & Skin Clinic",
      location: "Delhi",
      period: "January 2020 – September 2021",
      achievements: [
        "Managed Shopify e-commerce store.",
        "Managed Amazon and Flipkart seller accounts.",
        "Ran Google Ads and Facebook Ads for product sales and lead generation.",
        "Conducted regular SEO audits and website optimisation."
      ]
    },
    {
      role: "Digital Marketing Executive",
      company: "FirstGPP Real Estate",
      location: "Dubai",
      period: "January 2019 – December 2019",
      achievements: [
        "Built the company's website.",
        "Managed SEO and PPC campaigns.",
        "Executed email marketing activities.",
        "Generated leads through digital marketing channels."
      ]
    },
    {
      role: "SEO Executive",
      company: "Himalayan Trips LLP",
      location: "Shimla",
      period: "January 2018 – January 2019",
      achievements: [
        "Led a small digital marketing team.",
        "Planned weekly and monthly budgets, tasks and content calendars.",
        "Managed WordPress websites.",
        "Executed Facebook and Google Ads campaigns.",
        "Managed SEO and link-building activities."
      ]
    },
    {
      role: "Digital Marketing Executive (Freelance)",
      company: "Muviman / Spotflix",
      location: "Delhi",
      period: "January 2017 – January 2018",
      achievements: [
        "Promoted mobile applications using Google Ads and Facebook advertising.",
        "Managed SEO and link-building campaigns."
      ]
    },
    {
      role: "Online Marketing Executive",
      company: "Vivo Infosys Pvt Ltd",
      location: "Delhi",
      period: "July 2015 – December 2016",
      achievements: [
        "Managed the company website and social media channels.",
        "Handled on-page and off-page SEO."
      ]
    }
  ],

  /* ── 6. Featured Projects & Case Studies ───────────────────────────── */
  PROJECTS: [
    {
      id: "proj-1",
      tag: "Google Ads Account Optimisation",
      client: "Avanta Business Centre",
      title: "Reducing Wasted Ad Spend Through Campaign Restructuring",
      challenge: "The advertising account needed better budget allocation and campaign efficiency across multiple high-value Delhi NCR locations.",
      strategy: "Audited the Google Ads account, identified approximately ₹2.5 lakh in wasted spend, consolidated campaigns from 12 to 7 based on cost-per-lead performance, and focused budget on high-performing clusters.",
      results: [
        { metric: "12 → 7", label: "Campaigns Consolidated" },
        { metric: "₹2.5 Lakh", label: "Wasted Spend Identified" },
        { metric: "170 Leads", label: "Form Leads in 46 Days" },
        { metric: "₹4.7 Lakh", label: "Spend in Audit Period" }
      ],
      periodNote: "Campaign period results over 46 days"
    },
    {
      id: "proj-2",
      tag: "Campaign Performance Analysis",
      client: "Avanta Business Centre",
      title: "Location-Wise Performance Marketing",
      challenge: "Optimising disparate location dynamics across Delhi NCR with tailored Search and Performance Max strategies.",
      strategy: "Segmented bidding by hyper-local intent and deployed dedicated PMax assets to capitalise on commercial office search demand.",
      results: [
        { metric: "12.6%", label: "Connaught Place CTR" },
        { metric: "₹1,805", label: "Connaught Place CPL" },
        { metric: "₹1,092", label: "Eros Tower PMax CPL" },
        { metric: "7 Locations", label: "Delhi NCR Coverage" }
      ],
      chartData: [
        { location: "Connaught Place (Search)", ctr: "12.6%", cpl: "₹1,805", type: "Search" },
        { location: "Eros Tower (PMax)", ctr: "High Conv.", cpl: "₹1,092", type: "PMax" },
        { location: "Nehru Place", ctr: "9.4%", cpl: "₹1,940", type: "Search" },
        { location: "Aerocity", ctr: "11.1%", cpl: "₹2,150", type: "PMax" }
      ],
      periodNote: "Results from specific campaign period, not lifetime results."
    },
    {
      id: "proj-3",
      tag: "CRM & Revenue Attribution Analysis",
      client: "Avanta Business Centre",
      title: "Understanding What Actually Drives Revenue",
      challenge: "High lead volume did not uniformly correlate with closed deals. Marketing needed full revenue attribution.",
      strategy: "Analysed 2,900+ CRM leads and 600+ sales opportunities over a full year to cross-reference acquisition channels against closed sales values.",
      results: [
        { metric: "2,900+", label: "CRM Leads Analysed" },
        { metric: "600+", label: "Opportunities Evaluated" },
        { metric: "Top Volume", label: "Google PPC Leads" },
        { metric: "75%", label: "Revenue from Sales Hotline" }
      ],
      keyInsight: "More leads do not always mean more revenue. Understanding the complete customer journey is essential for smarter marketing decisions.",
      periodNote: "12-month full-funnel CRM attribution study"
    },
    {
      id: "proj-4",
      tag: "Technical SEO & Website Optimisation",
      client: "Avanta Business Centre",
      title: "Building Stronger Organic Search Visibility",
      challenge: "Enhancing organic discovery for prime serviced office terms while preparing pages for generative AI search engines.",
      strategy: "Implemented comprehensive JSON-LD structured data, rebuilt blog and regional location hubs, and coded bespoke conversion-focused HTML/CSS landing pages.",
      results: [
        { metric: "JSON-LD", label: "Structured Data Deployed" },
        { metric: "AI-Ready", label: "Optimised for Answer Engines" },
        { metric: "Custom Code", label: "HTML/CSS Landing Pages" },
        { metric: "Full Audit", label: "On-Page & Technical Revamp" }
      ],
      periodNote: "Ongoing organic search infrastructure"
    },
    {
      id: "proj-5",
      tag: "E-Commerce & Performance Marketing",
      client: "Berkowits Hair & Skin Clinic & Poppy Seed Communication",
      title: "Growing E-commerce Through Integrated Digital Marketing",
      challenge: "Scaling multi-channel retail across direct-to-consumer storefronts and major e-commerce marketplaces simultaneously.",
      strategy: "Integrated Shopify store administration with Amazon Seller Central and Flipkart marketplace accounts. Synchronised Google Ads product campaigns and Meta paid social.",
      results: [
        { metric: "Shopify", label: "Store Management" },
        { metric: "Marketplaces", label: "Amazon & Flipkart" },
        { metric: "Omnichannel", label: "Google & Meta Ads" },
        { metric: "SEO", label: "Product Listing Optimisation" }
      ],
      periodNote: "Multi-client e-commerce operations"
    }
  ],

  /* ── 7. Skills & Expertise (5 Categories) ─────────────────────────── */
  SKILLS: [
    {
      category: "PAID ADVERTISING",
      icon: "🎯",
      items: [
        "Google Ads",
        "Search Campaigns",
        "Performance Max",
        "Display Advertising",
        "Remarketing",
        "Meta Ads",
        "Facebook Ads",
        "Instagram Ads",
        "LinkedIn Ads",
        "Amazon Ads",
        "Bid Management",
        "Budget Optimisation",
        "Keyword Management",
        "Negative Keywords"
      ]
    },
    {
      category: "TRACKING AND ANALYTICS",
      icon: "📊",
      items: [
        "Google Analytics 4 (GA4)",
        "Google Tag Manager",
        "Google Search Console",
        "Conversion Tracking",
        "Marketing Attribution",
        "CRM Analysis",
        "HubSpot",
        "Data Studio",
        "Google Sheets Reporting"
      ]
    },
    {
      category: "SEO AND WEB DEVELOPMENT",
      icon: "⚡",
      items: [
        "Technical SEO",
        "On-Page SEO",
        "Structured Data",
        "JSON-LD Schema",
        "WordPress",
        "HTML",
        "CSS",
        "Landing Page Development",
        "Conversion Rate Optimisation (CRO)",
        "Off-Page SEO",
        "SEO Audits",
        "Link Building"
      ]
    },
    {
      category: "E-COMMERCE",
      icon: "🛍️",
      items: [
        "Shopify",
        "Amazon Seller Central",
        "Flipkart Seller Accounts",
        "E-commerce Advertising",
        "Product Listing Optimisation"
      ]
    },
    {
      category: "MARKETING AND MANAGEMENT",
      icon: "🚀",
      items: [
        "Lead Generation",
        "Digital Marketing Strategy",
        "Team Leadership",
        "Budget Planning",
        "Email Marketing",
        "Mailchimp",
        "Social Media Marketing",
        "Canva",
        "Marketing Reporting",
        "Campaign Management"
      ]
    }
  ],

  /* ── 8. Education & Certifications ────────────────────────────────── */
  EDUCATION: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Chandigarh University"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "JECRC University, Jaipur"
    }
  ],

  CERTIFICATIONS: [
    {
      name: "Google AdWords Search Certification",
      issuer: "Google",
      badge: "Search Certified"
    },
    {
      name: "Google AdWords Fundamentals",
      issuer: "Google",
      badge: "Fundamentals"
    },
    {
      name: "Certified Digital Marketing Consultant",
      issuer: "Digiperform, Delhi",
      badge: "Consultant"
    }
  ],

  /* ── 9. Résumé Modal / Drop-Down Content ──────────────────────────── */
  RESUME: {
    title: "MY PROFESSIONAL JOURNEY",
    subtitle: "10+ Years of Experience in Digital Marketing and Performance Growth.",
    downloadText: "DOWNLOAD MY RÉSUMÉ",
    downloadUrl: "media/resume.pdf"
  },

  /* ── 10. Contact ─────────────────────────────────────────────────── */
  CONTACT: {
    heading: "LET'S BUILD SOMETHING THAT GROWS.",
    supportingText: "Have a marketing challenge, a growth opportunity or an interesting project?\nLet's connect and explore how data-driven marketing can deliver meaningful results.",
    cta: "Connect With Me",
    cards: [
      { type: "Email", value: "sanjusonyy@gmail.com", href: "mailto:sanjusonyy@gmail.com", icon: "email" },
      { type: "Phone", value: "+91 8178440551", href: "tel:+918178440551", icon: "phone" },
      { type: "LinkedIn", value: "linkedin.com/in/sanjeevkumar-odmm", href: "https://www.linkedin.com/in/sanjeevkumar-odmm", icon: "linkedin" }
    ]
  }
};
