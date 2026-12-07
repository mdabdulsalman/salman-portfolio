/*
 * ALL portfolio content lives in this file.
 * Edit the values below; the pages render themselves from this data.
 */
window.PORTFOLIO = {
  person: {
    name: "Salman Mohammed Abdul",
    initials: "SM",
    title: "Product Manager · AI, Automation & Enterprise Software",
    tagline: "I build software and AI tools that take manual work off people's plates, and ship them to the teams who use them every day.",
    location: "Seattle, WA",
    email: "mdabdulsalman98@gmail.com",
    resume: "", // add "assets/resume.pdf" once the PDF is in the assets folder
    photo: "",  // e.g. "assets/photo.jpg" — leave empty to show initials
    links: {
      linkedin: "https://www.linkedin.com/in/mdabdulsalman",
      github: "https://github.com/mdabdulsalman",
      medium: ""
    },
    status: "Open to Product Manager roles",

    // Hero (new design)
    roles: ["Product Manager", "Technical PM", "AI & Automation", "Enterprise Software"],
    headline: ["From messy workflows", "to shipped products."],
    facts: [
      { k: "Role", v: "Product Manager" },
      { k: "Companies", v: "Tesla · Schneider Electric · Birlasoft" },
      { k: "Focus", v: "AI agents · Automation · Enterprise platforms" },
      { k: "Education", v: "M.S., Texas A&M (4.0)" },
      { k: "Location", v: "Seattle, WA" }
    ]
  },

  // "How the work moves" — numbered steps
  steps: [
    { title: "Discovery", body: "Talk to the people doing the work, read the data, and find the real problem." },
    { title: "Requirements", body: "Specs, rules and edge cases that engineers can build from." },
    { title: "Prioritization", body: "Rank the backlog by impact and effort, with the evidence attached." },
    { title: "Testing & release", body: "Acceptance testing gates every release. Go-live waits until it passes." },
    { title: "Launch & adoption", body: "Dry runs, training and onsite support until the feature actually sticks." }
  ],

  // "Clear on who owns what"
  owners: [
    { who: "I own", items: ["The problem and why it matters", "Requirements and acceptance criteria", "Backlog priority", "Testing sign-off", "Launch and adoption"] },
    { who: "With design", items: ["User flows", "Screens and labels", "Usability checks with real users"] },
    { who: "With engineering", items: ["System design and integrations", "Data and APIs", "Defect triage and fixes"] }
  ],

  impact: [
    { value: "$1.45M", label: "Annual savings from launches I led" },
    { value: "8+", label: "Sites launched with new software features" },
    { value: "60–70%", label: "Recurring support issues automated by an AI agent" },
    { value: "~150", label: "Backlog items owned and prioritized" }
  ],

  about: [
    "I'm a product manager who works where software meets real-world operations. I write requirements, own the backlog, gate releases through testing, and stay through the launch until the feature actually works for the people using it.",
    "I'm hands-on: I write SQL and Python, build internal tools and prototype AI agents, so I can find the root cause in the data before I write the spec.",
    "I hold a Master's in Industrial Engineering (4.0) from Texas A&M. Before that I shipped enterprise and mobile products at Schneider Electric and Birlasoft."
  ],

  principles: [
    { title: "Find the root cause in the data", body: "What looks like a software bug is often a data problem. I check before I write the fix." },
    { title: "Gate the launch, protect the user", body: "Dry runs, soft launches and rollback plans. Go-live waits until testing passes." },
    { title: "Automate with a human in the loop", body: "AI handles the routine, escalates the rest, and earns trust one use case at a time." }
  ],

  caseStudies: [
    {
      id: "ai-support-agent",
      title: "An AI agent that triages and fixes support requests",
      company: "Tesla",
      type: "Professional",
      year: "2026",
      tags: ["AI agents", "Automation", "Built it myself"],
      summary: "Designed and built an AI workflow that reads support chats, diagnoses the issue, and resolves routine problems automatically.",
      headlineMetric: { value: "60–70%", label: "of recurring issue types handled automatically" },
      role: "Product owner and builder",
      kind: "AI automation",
      tabTitle: "AI support agent",
      subtitle: "Taking routine support work off people's plates.",
      compare: { title: "Recurring issue types needing manual lookup", before: { label: "Before", value: "All", n: 100 }, after: { label: "After, estimated", value: "30–40%", n: 35, estimated: true } },
      collaborators: "Support team · Engineering",
      skills: ["AI agents", "Python", "SQL", "APIs", "Guardrails", "Rollout"],
      takeaway: "Let AI handle the routine, and keep a person in the loop for everything new.",
      tldr: "Recurring support tickets each needed someone to look them up and fix them by hand. I built an AI agent that classifies each request and either fixes it, replies with instructions, or escalates to a person.",
      sections: [
        { heading: "What I did", list: [
          "Ranked automation candidates by volume and effort from ticket history",
          "Defined when the agent fixes, replies or escalates",
          "Built safeguards: read-only checks, verification after every change, human review of new issue types"
        ]},
        { heading: "Impact", list: [
          "60–70% of recurring issue types handled without manual lookup",
          "Investigation time cut from hours to about 30 minutes"
        ]}
      ]
    },
    {
      id: "shipment-planning-launch",
      title: "Launching a shipment-planning feature across sites",
      company: "Tesla",
      type: "Professional",
      year: "2025–26",
      tags: ["Launch", "Integrations", "Enterprise software"],
      summary: "Helped define and test a feature that plans shipments before work starts, then led its launch at three sites.",
      headlineMetric: { value: "2×", label: "items per shipment after launch" },
      role: "Requirements, testing and launch lead",
      kind: "Launch",
      tabTitle: "Shipment planning",
      subtitle: "Planning the shipment before the work starts.",
      compare: { title: "Items per shipment, relative", before: { label: "Before", value: "1×", n: 1 }, after: { label: "After launch", value: "2×", n: 2 } },
      collaborators: "Engineering · Operations · Transportation",
      skills: ["Requirements", "Integrations", "Edge-case testing", "Launch planning", "Rollback plans"],
      takeaway: "A launch isn't done at go-live. It's done when the floor runs better than before.",
      tldr: "Work was planned in the wrong order, so shipments left fragmented. I worked with engineering on requirements, caught defects in testing, and led a staged launch with a rollback plan.",
      sections: [
        { heading: "What I did", list: [
          "Defined requirements across two integrated systems",
          "Tested edge cases and caught defects before go-live",
          "Ran launches with dry runs, soft launch and onsite support"
        ]},
        { heading: "Impact", list: [
          "Items per shipment doubled",
          "Launched without hurting operating KPIs"
        ]}
      ]
    },
    {
      id: "robotics-integration",
      title: "Integrating robots to automate inventory counts",
      company: "Tesla",
      type: "Professional",
      year: "2025–26",
      tags: ["Robotics", "Integration", "Data analysis"],
      summary: "Owned the software integration that lets scanning robots replace manual counts, and used data to find a quick win that nearly doubles coverage.",
      headlineMetric: { value: "~2×", label: "coverage from one data-driven quick win" },
      role: "Integration owner",
      kind: "Robotics integration",
      tabTitle: "Robot inventory counts",
      subtitle: "Making software trust what the robots see.",
      compare: { title: "Count coverage, relative", before: { label: "Before", value: "1×", n: 1 }, after: { label: "After quick win, projected", value: "~2×", n: 1.95, estimated: true } },
      collaborators: "Robotics vendor · Engineering · Inventory teams",
      skills: ["Integrations", "Business case", "SQL analysis", "Rollout"],
      takeaway: "Before buying more automation, check the configuration you already have.",
      tldr: "Robots only save labor if the software trusts their scans. I owned the integration and the business case, and an analysis showed most of the gap came from configuration, not the robots.",
      sections: [
        { heading: "What I did", list: [
          "Specified how robot scan data flows in and when it counts automatically",
          "Built the business case and SQL analysis",
          "Supported rollout across multiple sites"
        ]},
        { heading: "Impact", list: [
          "Found a configuration change that nearly doubles coverage",
          "Live at multiple sites"
        ]}
      ]
    },
    {
      id: "rules-engine-rollout",
      title: "Rolling out a rules engine, and fixing the data under it",
      company: "Tesla",
      type: "Professional",
      year: "2024–25",
      tags: ["Rules engine", "Root cause", "Rollout"],
      summary: "Led a network rollout of system-directed rules, and traced early failures to a data problem.",
      headlineMetric: { value: "98.7%", label: "day-one compliance at launch" },
      role: "Requirements, testing and rollout",
      kind: "Rules engine",
      tabTitle: "Rules engine rollout",
      subtitle: "Fixing the data the software depends on.",
      compare: { title: "Rule pass rate", before: { label: "Early runs", value: "40%", n: 40 }, after: { label: "Day one at launch", value: "98.7%", n: 98.7 } },
      collaborators: "Engineering · Operations · Suppliers",
      skills: ["Root-cause analysis", "SQL", "Requirements", "Training", "Rollout"],
      takeaway: "Rules engines are only as good as the data underneath them.",
      tldr: "Early runs failed often. Instead of treating it as a software bug, I traced the failures to bad source data and started a program to fix it.",
      sections: [
        { heading: "What I did", list: [
          "Wrote requirements that shipped in a software release",
          "Rolled out to 8+ sites with training and procedures",
          "Used SQL to find and correct about 10,000 bad records"
        ]},
        { heading: "Impact", list: [
          "98.7% compliance on day one",
          "Started a data-quality program that unblocked later launches"
        ]}
      ]
    }
  ],

  projects: [
    { title: "Analytics module", desc: "Built and released an analytics view in an internal web app that tracks rule compliance by site.", tags: ["Analytics", "Built it myself"], links: [] },
    { title: "AI claims review assistant", desc: "Defined a human-in-the-loop AI panel that summarizes cases and suggests a decision for analysts.", tags: ["AI", "Requirements"], links: [] },
    { title: "AI packing recommendations", desc: "Standardized the data behind AI recommendations and drove testing and rollout.", tags: ["AI", "Rollout"], links: [] }
  ],

  experience: [
    { role: "Industrial Engineer, Product Management", org: "Tesla · Seattle, WA", dates: "Aug 2025 – Present", points: [
      "Own a backlog of ~150 items; write requirements, prioritize with engineering and gate releases",
      "Led multi-site launches delivering $1.45M/yr in savings",
      "Built an AI support agent and internal analytics tools"
    ]},
    { role: "Intern", org: "Tesla · Chicago, IL", dates: "Aug 2024 – May 2025", points: [
      "Led a rollout to 8+ sites with 98.7% day-one compliance"
    ]},
    { role: "Consultant Specialist", org: "Birlasoft · India", dates: "Jan 2023 – Jul 2023", points: [
      "Interviewed 40+ users and launched a mobile product in 4 months"
    ]},
    { role: "Product Analyst", org: "Schneider Electric · India", dates: "Aug 2020 – Jan 2023", points: [
      "Launched a global tracking platform in 8 months, saving $2.3M",
      "Named Best Engineer of the Year"
    ]}
  ],

  education: [
    { degree: "M.S. Industrial Engineering / Management", school: "Texas A&M University", dates: "2025", note: "GPA 4.0 / 4.0" },
    { degree: "B.Tech Mechanical Engineering", school: "Manipal University", dates: "2020", note: "" },
  ],

  skills: {
    "Product": ["Requirements", "Prioritization", "Testing & release", "Business cases", "Launch planning", "User discovery"],
    "Data & build": ["SQL", "Python", "AI agents", "LLM prototyping", "APIs & integrations", "Dashboards"],
    "Tools": ["Jira", "Confluence", "Figma", "Tableau", "Power BI"]
  },

  testimonials: [
    // From the Recognition list in the master resume. Only Nischal's is a verbatim quote;
    // the rest are summaries, so they show without quotation marks.
    { quote: "Single-handedly drove the network-wide rollout", name: "Nischal Sai", role: "Tesla · Nov 2025" },
    { text: "Launched a new shipment-planning flow at a site without hurting its operating KPIs.", name: "Jacob Fowler", role: "Tesla · Dec 2025" },
    { text: "Thanked as a key partner on several major e-commerce improvement projects, from scoping to rollout.", name: "Younes Bensouda", role: "Tesla · Nov 2025" },
    { text: "Recognized for flagging a critical failure during a new launch and rallying the team to resolve it.", name: "Sumit Arora", role: "Tesla · Jun 2026" },
    { text: "Named Best Engineer of the Year.", name: "Award", role: "Schneider Electric" }
  ]
};
