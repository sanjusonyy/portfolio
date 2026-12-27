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
    email: "sanjjeevkr@gmail.com",
    phone: "+91 8178440551",
    linkedin: "https://www.linkedin.com/in/sanjeevkumar-performance-marketing",
    linkedinDisplay: "linkedin.com/in/sanjeevkumar-performance-marketing",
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
     * - Clip 6 (18.35 - 22.29s): Pulls down screen (Resume) & holds it (Contact)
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
      { t: [9.80, 9.80],  h: 2.6, isHold: true },   // Hold: seated on white chair, 8-job timeline active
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

      { t: [19.60, 20.40],h: 0.5 },                 // Pull-down finishes while the résumé card is still up

      // ── CONTACT (Clip 6 part 2) ──
      { t: [20.40, 20.90],h: 0.5, id: "contact",    label: "Contact" },
      { t: [20.90, 20.90],h: 2.4, isHold: true }    // Hold: smiling, both hands gripping the résumé sheet (page ends here)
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
      { time: 18.35, shift: 0 },   // Centered for resume pull-down
      { time: 19.9,  shift: 0 },
      { time: 20.7,  shift: 17 },  // Right of contact card, holding the résumé
      { time: 22.29, shift: 17 }
    ]
  },

  /* ── 4. About Section ─────────────────────────────────────────────── */
  ABOUT: {
    heading: "ABOUT ME",
    mainTitle: "I BUILD DIGITAL GROWTH THAT DELIVERS RESULTS.",
    introParagraphs: [
      "I have been in digital marketing since 2015. Today I run online marketing at Avanta Business Centre, a serviced office and coworking brand in Delhi NCR, where I manage a ₹35L+ annual ad budget, lead a team of 6 and report directly to the CEO.",
      "What I do best: Google Ads lead generation, conversion tracking, landing pages that convert and a clean line from ad spend to sales. I judge every channel by the qualified leads it brings in, not by clicks.",
      "In 2018, I ran Google and Facebook ads for a travel company in Shimla, and leads went from 300 to 500 a quarter. It was the first campaign I saw turn into real enquiries, and it is why I stayed in performance marketing.",
      "I have worked across multiple industries, including serviced offices, real estate, healthcare, beauty and e-commerce.",
      "I am currently exploring marketing automation and AI-powered marketing tools."
    ],
    stats: [
      { value: "~125%", label: "Growth in Paid Leads at Avanta (FY 2023-24 to FY 2025-26)" },
      { value: "~26%",  label: "Lower Cost Per Lead Over the Same Period" },
      { value: "2,900+",label: "CRM Leads Analysed" }
    ],
    statement: "From campaign strategy to conversion tracking, I believe every marketing decision should be backed by data."
  },

  /* ── 5. Professional Experience (8 entries reverse chronological) ─── */
  EXPERIENCE: [
    {
      role: "Online Marketing Manager",
      company: "Avanta Business Centre Pvt Ltd",
      location: "New Delhi",
      period: "May 2023 – Present",
      achievements: [
        "Run online marketing for a serviced office and coworking brand across seven Delhi NCR business centre locations.",
        "Lead a team of 6 across SEO, content, design, social and PPC support, reporting directly to the CEO.",
        "Manage a ₹35L+ annual ad budget, mostly on Google Ads.",
        "Grew paid leads by about 125% and cut cost per lead by about 26% (FY 2023-24 to FY 2025-26).",
        "Audited 60 Google Ads campaigns, moved budget to proven campaigns, restructured the account, cleaned up search terms and changed the bidding strategy.",
        "Identified approximately ₹2.5 lakh in wasted advertising spend and consolidated campaigns from 12 to 7 based on cost-per-lead performance.",
        "In one 46-day period, the account generated 170 form leads from ₹4.7 lakh in advertising spend.",
        "Connaught Place Search campaigns achieved a 12.6% CTR and ₹1,805 cost per lead; Eros Tower Performance Max achieved ₹1,092 cost per lead.",
        "Set up conversion tracking, filtered spam leads out of the CRM and started weekly lead quality reviews with sales.",
        "Analysed 2,900+ CRM leads and 600+ opportunities, showing that Google drives lead volume while the sales hotline contributed 75% of revenue.",
        "Rolled out JSON-LD structured data across avanta.co.in and rebuilt the location landing pages for Google and AI search (AEO).",
        "A/B test ad copy and landing page versions.",
        "Run LinkedIn and Meta for awareness and YouTube for remarketing, and train the team on tools and process."
      ]
    },
    {
      role: "Digital Marketing Specialist",
      company: "Poppy Seed Communication",
      location: "Delhi",
      period: "November 2021 – May 2023",
      achievements: [
        "Managed 7 to 10 client accounts at a time, with about ₹10L to ₹25L a month in ad spend (est.).",
        "Ran lead generation for real estate and hospital clients, and ad campaigns plus Amazon, Flipkart and Shopify store work for e-commerce clients.",
        "Was given more accounts over time and worked on a pitch that won the agency a new client.",
        "Briefed designers and copywriters on ad creatives and wrote performance reports and recommendations for clients."
      ]
    },
    {
      role: "Digital Marketing Specialist",
      company: "Berkowits Hair & Skin Clinics",
      location: "Delhi",
      period: "January 2020 – October 2021",
      achievements: [
        "Ran PPC and social campaigns for hair transplant and hair loss treatments and doubled hair transplant leads, from 100 to 200 a year.",
        "Ran e-commerce for the clinic's hair and care products on Shopify, Amazon and Flipkart and improved ROAS from 1.2x to 2x.",
        "Ran YouTube campaigns and tracked social, web and campaign performance to improve conversion rates."
      ]
    },
    {
      role: "Digital Marketing Executive",
      company: "First GPP Real Estate",
      location: "Dubai",
      period: "January 2019 – December 2019",
      achievements: [
        "Generated property buyer and investor leads through PPC, SEO and social media.",
        "Built and managed the company website on WordPress, with regular SEO audits and site speed improvements.",
        "Ran email campaigns on Mailchimp and HubSpot."
      ]
    },
    {
      role: "Digital Marketing Executive",
      company: "Himalayan Trips LLP",
      location: "Shimla",
      period: "July 2018 – January 2019",
      achievements: [
        "Ran Google Ads and Facebook lead generation for tour packages and grew leads from 300 to 500 a quarter.",
        "Reviewed lead quality with the sales team and tightened targeting based on their feedback.",
        "Ran YouTube campaigns and managed social media, the WordPress site, landing pages, on-page SEO and link building."
      ]
    },
    {
      role: "Digital Marketing Executive",
      company: "Spotflik",
      location: "Delhi",
      period: "February 2018 – June 2018",
      achievements: []
    },
    {
      role: "Freelance Digital Marketer",
      company: "Self-employed",
      location: "Delhi",
      period: "January 2017 – January 2018",
      achievements: [
        "Digital marketing for small businesses."
      ]
    },
    {
      role: "Online Media Consultant",
      company: "Vivo Infosys Pvt Ltd",
      location: "Delhi",
      period: "July 2015 – December 2016",
      achievements: [
        "Managed the company website, social media and on-page and off-page SEO."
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
      strategy: "Audited 60 Google Ads campaigns, identified approximately ₹2.5 lakh in wasted spend, consolidated campaigns from 12 to 7 based on cost-per-lead performance, and focused budget on high-performing clusters.",
      results: [
        { metric: "~125%", label: "Growth in Paid Leads" },
        { metric: "~26%", label: "Lower Cost Per Lead" },
        { metric: "60", label: "Campaigns Audited" },
        { metric: "₹2.5 Lakh", label: "Wasted Spend Identified" }
      ],
      periodNote: "Lead and cost-per-lead results: FY 2023-24 to FY 2025-26"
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
        { location: "Eros Tower (PMax)", ctr: "High Conv.", cpl: "₹1,092", type: "PMax" }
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
        { metric: "1.2x → 2x", label: "E-commerce ROAS (Berkowits)" },
        { metric: "100 → 200", label: "Hair Transplant Leads a Year (Berkowits)" },
        { metric: "7 to 10", label: "Client Accounts at a Time (Poppy Seed)" },
        { metric: "3 Platforms", label: "Shopify, Amazon & Flipkart" }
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
        "YouTube Ads",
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
        "AI Search Optimisation (AEO)",
        "A/B Testing",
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
      institution: "Chandigarh University (June 2024 – April 2026)"
    },
    {
      degree: "Bachelor of Computer Applications (BCA), Computer Science",
      institution: "Jaipur Engineering College and Research Centre (JECRC)"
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
    },
    {
      name: "Certified Digital Marketing Executive",
      badge: "Executive"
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
      { type: "Email", value: "sanjjeevkr@gmail.com", href: "mailto:sanjjeevkr@gmail.com", icon: "email" },
      { type: "Phone", value: "+91 8178440551", href: "tel:+918178440551", icon: "phone" },
      { type: "LinkedIn", value: "linkedin.com/in/sanjeevkumar-performance-marketing", href: "https://www.linkedin.com/in/sanjeevkumar-performance-marketing", icon: "linkedin" }
    ]
  }
};
