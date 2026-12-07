/*
 * ALL portfolio content lives in this file.
 * Edit the values below; the pages render themselves from this data.
 * Rule: every line must show scope, judgment, measured impact or influence.
 */
window.PORTFOLIO = {
  person: {
    name: "Salman Mohammed Abdul",
    initials: "SM",
    title: "Product Manager · AI agents & enterprise automation",
    tagline: "5+ years shipping 0→1 platform integrations, enterprise automations, and AI products at Tesla, Schneider Electric and Birlasoft. Specializing in enterprise workflow automation, system integrations, and AI agents, with proven impact on cost, speed and reliability.",
    location: "Seattle, WA",
    email: "mdabdulsalman98@gmail.com",
    resume: "", // add "assets/resume.pdf" once the PDF is in the assets folder
    photo: "assets/photo.png", // poster for the intro video
    video: "",  // e.g. "assets/intro.mp4"; until set, the photo shows as a placeholder
    links: {
      linkedin: "https://www.linkedin.com/in/mdabdulsalman",
      github: "https://github.com/mdabdulsalman",
      medium: ""
    },
    status: "Open to Senior PM roles",

    roles: ["Product Manager", "AI agents", "Enterprise automation", "Platform integrations"],
    headline: ["From messy workflows", "to shipped products."],
  },

  impact: [
    { value: "$14.85M", label: "Annual savings from products I prioritized and launched", href: "#work" },
    { value: "~1,400", label: "Tickets a week resolved by an AI agent I shipped from 0→1" },
    { value: "$2.3M", label: "Saved by a global platform I launched" },
    { value: "5+ years", label: "In product, across three companies" }
  ],

  about: [
    "I'm a product manager who works where software meets real-world operations. I pick the problems worth solving, decide what not to build, and stay through the launch until the floor runs better than before.",
    "I'm hands-on: I write SQL and Python, build internal tools and prototype AI agents, so I can find the root cause in the data before I write the spec."
  ],

  principles: [
    { title: "Find the root cause in the data", body: "What looks like a software bug is often a data problem. I check before I write the fix." },
    { title: "Gate the launch, protect the user", body: "Dry runs, soft launches and rollback plans. Go-live waits until testing passes." },
    { title: "Automate with a human in the loop", body: "AI handles the routine, escalates the rest, and earns trust one use case at a time." }
  ],

  // "The product area I own": problem space, direction, roadmap themes, metrics.
  productArea: {
    eyebrow: "The product area I own",
    vision: "A network where the system plans the work, and people handle the exceptions.",
    problem: "I work on the software that moves every spare part through a North American distribution network: putting it away, keeping shelves stocked, counting it, packing it and getting it on the right truck. When it works, a repair waiting on a part gets that part on time. When it doesn't, people fill the gaps with spreadsheets and manual work.",
    users: ["Warehouse associates and site leads", "Inventory control teams", "Transportation planners", "Support and engineering teams"],
    northStar: { metric: "On-time shipping", why: "The one number every site, customer and team agrees on. Everything below feeds it." },
    themes: [
      {
        name: "Plan before anything moves",
        bet: "Shipments planned before picking starts, and trucks loaded in stop order.",
        now: "Shipment planning live across the network",
        next: "Load sequencing by stop (on the 2026 roadmap)",
        notDoing: "Planning from the day's live orders, until the static plan is stable everywhere."
      },
      {
        name: "Trust inventory without hand counts",
        bet: "Robots and the system's own data confirm stock, so people only count what disagrees.",
        now: "Robot counts live at three sites",
        next: "Plan-based counting, targeting 30% faster counts and 99.5% accuracy",
        notDoing: "Buying more hardware before the configuration we have is fully used."
      },
      {
        name: "AI that maintains the system",
        bet: "AI agents take over routine data upkeep and support fixes, with a person approving anything new.",
        now: "AI support agent fixing ~65% of routine tickets (est.)",
        next: "Agents for item classification, restocking rules and packing",
        notDoing: "Agents taking actions nobody can audit or roll back."
      }
    ],
    metrics: [
      { name: "Labor hours per order line", feeds: "Plan before anything moves" },
      { name: "Lines per shipment", feeds: "Plan before anything moves" },
      { name: "Inventory accuracy", feeds: "Trust inventory without hand counts" },
      { name: "Tickets resolved without a person", feeds: "AI that maintains the system" }
    ]
  },

  // Each case: stakes (tldr) → the call I made (decision) → what I drove → measured result.
  caseStudies: [
    {
      id: "shipment-planning-launch",
      title: "Planning shipments before picking starts",
      company: "Tesla",
      type: "Professional",
      year: "2025–26",
      tags: ["Launch", "Integrations", "Enterprise software"],
      summary: "Defined and launched a feature that plans each shipment before work starts, across the distribution network.",
      headlineMetric: { value: "$13M/yr", label: "savings from my part of the network launch" },
      role: "Product lead: requirements, business case, launch",
      team: "15 people across engineering, operations and transportation",
      kind: "Launch",
      tabTitle: "Shipment planning",
      subtitle: "$13M a year by planning the shipment before the work starts.",
      compare: { title: "Lines per shipment, relative", before: { label: "Before", value: "1×", n: 1 }, after: { label: "After launch", value: "2×", n: 2 } },
      collaborators: "Engineering · Operations · Transportation",
      skills: ["Requirements", "Business case", "Integrations", "Staged rollout", "Rollback plans"],
      decision: {
        chose: "Plan each shipment before picking, from data the transportation system already had, and launch site by site with a dry run, soft launch and rollback plan.",
        cut: "Dynamic planning from the day's live orders. It was the bigger idea, but it would have delayed every site, so I left it for a later version."
      },
      takeaway: "A launch isn't done at go-live. It's done when the floor runs better than before.",
      tldr: "Warehouses picked first and planned shipments after, so orders left in fragments. That meant more trucks, more handling and missed ship dates.",
      sections: [
        { heading: "What I did", list: [
          "Defined how two systems agree on each shipment before picking starts",
          "Wrote the business case and caught launch-blocking defects in testing",
          "Led site launches: dry run, soft launch, onsite support, rollback plan"
        ]},
        { heading: "Impact", list: [
          "$13M/yr in savings from my part of the launch",
          "Lines per shipment doubled; 8 picking zones became 1 at one site",
          "95.4% on-time shipping at one site, with no hit to operating KPIs"
        ]}
      ]
    },
    {
      id: "robotics-integration",
      title: "Fixing the configuration before buying more robots",
      company: "Tesla",
      type: "Professional",
      year: "2025–26",
      tags: ["Robotics", "Integration", "Data analysis"],
      summary: "Owned the integration that lets scanning robots replace manual inventory counts, and found that the coverage gap was configuration, not hardware.",
      headlineMetric: { value: "$1.5M/yr", label: "cost savings from automated counts" },
      role: "Integration owner and business case",
      team: "Robotics vendor, engineering and inventory teams",
      kind: "Robotics integration",
      tabTitle: "Robot inventory counts",
      subtitle: "Making software trust what the robots see.",
      compare: { title: "Shelf coverage counted by robots, projected", before: { label: "Today", value: "19%", n: 19 }, after: { label: "After the fix", value: "37%", n: 37, estimated: true } },
      collaborators: "Robotics vendor · Engineering · Inventory teams",
      skills: ["Integrations", "Business case", "SQL analysis", "Rollout"],
      decision: {
        chose: "Change the storage configuration so robots could see more of the shelves. That roughly doubles coverage with the robots already on site.",
        cut: "Buying more robots or scan routes before the configuration gap was closed."
      },
      takeaway: "Before buying more automation, check the configuration you already have.",
      tldr: "Robots only save labor if the software trusts their scans. Coverage was low, and the obvious fix was more robots.",
      sections: [
        { heading: "What I did", list: [
          "Specified how scan data flows in and when a location counts automatically",
          "Built the business case, and the SQL analysis that found the coverage gap",
          "Launched at two sites, with a third already live"
        ]},
        { heading: "Impact", list: [
          "$1.5M/yr in cost savings from automated counting",
          "A configuration fix that takes coverage from 19% to 37%"
        ]}
      ]
    },
    {
      id: "ai-support-agent",
      title: "An AI agent that triages and fixes support tickets",
      company: "Tesla",
      type: "Professional",
      year: "2026",
      tags: ["AI agents", "Automation", "Built it myself"],
      summary: "Designed and built an AI workflow that reads support chats, diagnoses the issue, and fixes routine problems automatically.",
      headlineMetric: { value: "65%", label: "of ~1,400 weekly tickets fixed without a person (est.)" },
      role: "Product owner and builder",
      team: "Support team and engineering",
      kind: "AI automation",
      tabTitle: "AI support agent",
      subtitle: "Taking routine support work off people's plates, safely.",
      compare: { title: "Outcome per 100 tickets, estimated", before: { label: "Fixed by the agent", value: "65", n: 65, estimated: true }, after: { label: "Passed to a person", value: "25", n: 25, estimated: true } },
      collaborators: "Support team · Engineering",
      skills: ["AI agents", "Evaluation", "Python", "SQL", "Guardrails"],
      decision: {
        chose: "Automate only issue types with a known, checkable fix. Every change is verified after it's written, and anything new goes to a person.",
        cut: "Letting the agent attempt unknown errors. It flags them for a weekly review instead."
      },
      takeaway: "Let AI handle the routine, and keep a person in the loop for everything new.",
      tldr: "About 1,400 support tickets a week, each needing someone to look it up and fix it by hand. Most were repeats of known problems.",
      sections: [
        { heading: "How it performs (estimated)", list: [
          "65% fixed correctly, 10% fixed wrong, 25% passed to a person",
          "Investigation time cut from hours to about 30 minutes"
        ]},
        { heading: "How I keep it safe", list: [
          "Bi-weekly regression tests of every issue type it fixes",
          "An issue type is retired from automation once a release fixes it for good",
          "Read-only checks, verification after every change, approved reply wording"
        ]}
      ]
    },
    {
      id: "global-serial-tracking",
      title: "Tracking every unit across borders",
      company: "Schneider Electric",
      type: "Professional",
      year: "2020–23",
      tags: ["Global launch", "Compliance", "Enterprise software"],
      summary: "Launched a global serialization platform so compliance, audit and finance teams could trace every unit to its final market.",
      headlineMetric: { value: "$2.3M", label: "saved, with 80% better product visibility" },
      role: "Product manager",
      team: "11 people: engineering, project management, finance, compliance, audit, distribution",
      kind: "Global platform",
      tabTitle: "Global serial tracking",
      subtitle: "One serial record across two continents, in 8 months.",
      collaborators: "Compliance · Audit · Finance · Distribution",
      skills: ["Global rollout", "Requirements", "Compliance", "Stakeholder alignment"],
      takeaway: "Compliance problems are data problems: if you can't trace it, you can't control it.",
      tldr: "Products were being resold across borders outside authorized channels, often to avoid taxes. Compliance, audit and finance teams couldn't see where a unit ended up.",
      sections: [
        { heading: "What I did", list: [
          "Defined one serial-data standard across North America and EMEA",
          "Aligned engineering, finance, compliance, audit and distribution on one rollout",
          "Launched across both regions in 8 months"
        ]},
        { heading: "Impact", list: [
          "$2.3M saved",
          "80% better product visibility across regions"
        ]}
      ]
    }
  ],

  projects: [
    { title: "Rules engine rollout", desc: "Traced a 40% rule pass rate to bad supplier data, drove a fix of about 10,000 records, and reached 98.7% compliance at launch.", tags: ["Root cause", "Rollout"], links: [] },
    { title: "Saying no to a faster-looking trial", desc: "A new picking method gave 22% more lines per trip, but trips took 22% longer. I recommended a controlled trial instead of scaling it.", tags: ["Experiment", "Judgment"], links: [] },
    { title: "Re-slotting from user feedback", desc: "Replaced an untracked spreadsheet process with an approval-gated workflow, prioritized from site feedback.", tags: ["Discovery", "Requirements"], links: [] },
    { title: "Analytics module", desc: "Built and shipped a compliance view used in a network-wide review with site owners. Technicians asked for access.", tags: ["Analytics", "Built it myself"], links: [] },
    { title: "AI claims review assistant", desc: "Spec'd a human-in-the-loop AI panel that summarizes claims and suggests a decision. The panel and decision engine are now live.", tags: ["AI", "Requirements"], links: [] },
    { title: "AI packing recommendations", desc: "Standardized the box data behind AI packing recommendations and drove testing and rollout.", tags: ["AI", "Rollout"], links: [] }
  ],

  experience: [
    { role: "Product Manager", org: "Tesla · Seattle, WA", dates: "Aug 2025 – Present", points: [
      "Lead operations-software features for a North American distribution network; took over a departing PM's roadmap",
      "Led launches delivering $14.85M/yr in savings",
      "Run weekly launch updates for leadership; aligned packaging, quality, finance and regional teams on one chargeback rule",
      "Built an AI support agent handling ~1,400 tickets a week"
    ]},
    { role: "Intern", org: "Tesla · Chicago, IL", dates: "Aug 2024 – May 2025", points: [
      "Led a rules-engine rollout to 8+ sites, with up to 98.7% compliance at launch"
    ]},
    { role: "Product Consultant", org: "Birlasoft · India", dates: "Jan 2023 – Jul 2023", points: [
      "Ran discovery with 40+ users at a manufacturing site and prioritized 20+ pain points across production, plant-to-warehouse flow and shipping",
      "Launched a new mobile supply-chain product in 4 months with cross-functional teams, cutting pick, pack and load cycle times",
      "Optimized enterprise-system integrations on assembly lines, reducing production lead time 9%"
    ]},
    { role: "Product Analyst", org: "Schneider Electric · India", dates: "Aug 2020 – Jan 2023", points: [
      "Launched a global serial-tracking platform across North America and EMEA in 8 months: $2.3M saved, 80% better product visibility",
      "Turned customer insights into $140K of new revenue; named Best Engineer of the Year",
      "Shipped 85 ERP change requests in monthly agile sprints with 100% user acceptance and a 94% average satisfaction score"
    ]}
  ],

  skills: {
    "Hands-on": ["SQL", "Python", "AI agents", "LLM prototyping", "APIs & integrations", "Dashboards"]
  },

  testimonials: [
    // Only Nischal's is a verbatim quote; the rest are summaries, so they show without quotation marks.
    { quote: "Single-handedly drove the network-wide rollout", context: "of a new rules engine.", name: "Nischal Sai", role: "Sr. Supply Chain Manager · Tesla" },
    { text: "Launched a new shipment-planning flow at a site without hurting its operating KPIs.", name: "Jacob Fowler", role: "General Manager, Service Distribution · Tesla" },
    { text: "Thanked as a key partner on several major e-commerce improvement projects, from scoping to rollout.", name: "Younes Bensouda", role: "Sr. Data Scientist · Tesla" },
    { text: "Recognized for flagging a critical failure during a new launch and rallying the team to resolve it.", name: "Sumit Arora", role: "Sr. Technical Project Manager · Tesla" },
    { text: "Named Best Engineer of the Year.", name: "Award", role: "Schneider Electric" }
  ]
};
