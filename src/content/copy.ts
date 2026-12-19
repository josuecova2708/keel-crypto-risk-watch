// All user-facing copy for the landing page lives in this file.
// Prices are numbers (USD per month); the yearly discount lives in src/lib/pricing.ts.

export type PlanId = "free" | "pro" | "team";

export const COPY = {
  brand: {
    name: "Keel",
    tagline: "Portfolio risk alerts in plain English",
  },
  meta: {
    title: "Keel — Crypto portfolio risk alerts in plain English",
    description:
      "Keel tracks your crypto portfolio across exchanges and tells you, in plain English, when your risk changes. Start a free 14-day trial.",
  },
  nav: {
    homeLabel: "Keel home",
    menuLabel: "Page sections",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: "Start free trial",
  },
  hero: {
    eyebrow: "Crypto portfolio risk monitor",
    headline: "Know your risk before the market does.",
    subhead:
      "Keel reads your balances across every exchange you use and tells you, in plain English, when your exposure drifts past the limits you set.",
    notes: ["14 days free", "No card required", "Read-only access"],
  },
  form: {
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    submit: "Start free trial",
    submitting: "Sending",
    hint: "14-day free trial. No card required.",
    honeypotLabel: "Leave this field empty",
    selectedPlanPrefix: "Selected plan",
    errors: {
      invalidEmail: "Enter a valid email address, like you@example.com.",
      notConfigured: "Signups are not open yet. Please check back soon.",
      deliveryFailed: "We could not save your signup. Please try again in a moment.",
    },
    success: {
      title: "You are on the list.",
      body: "Watch your inbox for next steps. We sent nothing else to",
    },
  },
  dashboard: {
    figureLabel: "Example Keel dashboard showing portfolio allocation and three risk alerts",
    title: "Portfolio",
    illustrative: "Illustrative data",
    exchangesLabel: "Exchanges",
    exchangesValue: "3 connected",
    syncLabel: "Last sync",
    syncValue: "2 min ago",
    concentrationLabel: "Largest position",
    concentrationValue: "62%",
    concentrationNote: "Your limit is 50%",
    allocationLabel: "Allocation",
    allocationAria: "Allocation: Bitcoin 62%, Ether 21%, Solana 9%, stablecoins 8%",
    allocation: [
      { ticker: "BTC", name: "Bitcoin", percent: 62 },
      { ticker: "ETH", name: "Ether", percent: 21 },
      { ticker: "SOL", name: "Solana", percent: 9 },
      { ticker: "USD", name: "Stablecoins", percent: 8 },
    ],
    alertsLabel: "Open alerts",
    alertsCount: "3",
    alerts: [
      {
        level: "High",
        text: "Bitcoin is now 62% of your portfolio. That is above your 50% limit.",
        time: "09:14",
      },
      {
        level: "Med",
        text: "71% of your holdings sit on a single exchange.",
        time: "Yesterday",
      },
      {
        level: "Low",
        text: "You paid more in fees this week than in the previous four combined.",
        time: "Mon",
      },
    ],
  },
  how: {
    index: "01",
    label: "How it works",
    title: "Three steps. No spreadsheets.",
    steps: [
      {
        number: "01",
        title: "Connect",
        body: "Add each exchange with a read-only API key. Keel can see balances and trades. It can never move or trade your funds.",
      },
      {
        number: "02",
        title: "Monitor",
        body: "Keel combines every account into one position and checks it against your limits around the clock.",
      },
      {
        number: "03",
        title: "Get alerted",
        body: "When something crosses a line, you get one clear sentence: what changed, by how much, and why it matters.",
      },
    ],
  },
  features: {
    index: "02",
    label: "Features",
    title: "Built for the questions you actually ask.",
    rows: [
      {
        id: "alerts",
        tag: "A / Alerts",
        title: "Alerts written like a person wrote them.",
        body: "Set limits once. Keel watches concentration, exchange exposure and stablecoin pegs, then explains each breach in a sentence you can act on.",
        points: [
          "Limits per asset, per exchange or for the whole portfolio",
          "Email and push, with quiet hours",
          "Every alert shows the numbers behind it",
        ],
      },
      {
        id: "fees",
        tag: "B / Fees report",
        title: "See what trading really costs you.",
        body: "Trading, withdrawal and network fees from every exchange, added up in one monthly report, so the quiet costs stop being quiet.",
        points: [
          "Fees grouped by exchange and by type",
          "Month-over-month comparison",
          "Flags unusually expensive trades",
        ],
      },
      {
        id: "tax",
        tag: "C / Tax export",
        title: "Tax season, exported.",
        body: "Keel keeps a complete trade history across accounts and exports it in the format your accountant or tax software expects.",
        points: [
          "FIFO, LIFO or average cost",
          "CSV and PDF, one file per tax year",
          "Flags transactions that need a second look",
        ],
      },
    ],
    alertsMock: {
      figureLabel: "Example alert rule and the message it sends",
      ruleLabel: "Rule",
      rule: [
        { key: "If", value: "any asset" },
        { key: "Is above", value: "50% of portfolio" },
        { key: "Then", value: "email + push" },
      ],
      messageLabel: "What you receive",
      message:
        "Bitcoin is now 62% of your portfolio, up from 48% last week. That is above your 50% limit.",
      status: "Triggered 09:14",
    },
    feesMock: {
      figureLabel: "Example monthly fees report by exchange",
      title: "Fees, last 30 days",
      totalLabel: "Total",
      total: "$138.05",
      columns: { exchange: "Exchange", trades: "Trades", fees: "Fees" },
      rows: [
        { exchange: "Northgate", trades: "41", fees: "$84.20", share: 61 },
        { exchange: "Cobalt", trades: "18", fees: "$41.75", share: 30 },
        { exchange: "Harbor", trades: "6", fees: "$12.10", share: 9 },
      ],
    },
    taxMock: {
      figureLabel: "Example tax export settings",
      title: "Tax export",
      fields: [
        { key: "Tax year", value: "2026" },
        { key: "Method", value: "FIFO" },
        { key: "Accounts", value: "3 exchanges" },
        { key: "Transactions", value: "1,284" },
      ],
      reviewLabel: "Need review",
      reviewValue: "12",
      formats: ["CSV", "PDF"],
      formatsLabel: "Formats",
    },
    illustrative: "Illustrative data",
  },
  pricing: {
    index: "03",
    label: "Pricing",
    title: "Simple pricing. Start free.",
    toggleLabel: "Billing period",
    monthly: "Monthly",
    yearly: "Yearly",
    yearlyBadge: "Save 20%",
    perMonth: "per month",
    billedMonthly: "Billed monthly",
    billedYearlyPrefix: "Billed yearly at",
    freeNote: "Free forever",
    highlightLabel: "Recommended",
    includesLabel: "Includes",
    plans: [
      {
        id: "free" as PlanId,
        name: "Free",
        monthly: 0,
        blurb: "For keeping an eye on one account.",
        cta: "Start free",
        highlighted: false,
        features: ["1 exchange", "Daily sync", "3 alert rules", "Email alerts"],
      },
      {
        id: "pro" as PlanId,
        name: "Pro",
        monthly: 12,
        blurb: "For anyone with funds in more than one place.",
        cta: "Start 14-day trial",
        highlighted: true,
        features: [
          "Unlimited exchanges",
          "Continuous sync",
          "Unlimited alert rules",
          "Email and push alerts",
          "Monthly fees report",
          "Tax export",
        ],
      },
      {
        id: "team" as PlanId,
        name: "Team",
        monthly: 39,
        blurb: "For funds, desks and shared treasuries.",
        cta: "Start team trial",
        highlighted: false,
        features: [
          "Everything in Pro",
          "5 seats included",
          "Shared portfolios",
          "Roles and permissions",
          "Activity log",
        ],
      },
    ],
    footnote: "Prices in USD. Every paid plan starts with a 14-day free trial.",
  },
  faq: {
    index: "04",
    label: "FAQ",
    title: "Questions, answered plainly.",
    items: [
      {
        q: "Can Keel move or trade my funds?",
        a: "No. Keel connects with read-only API keys. It can read balances and trade history, and nothing else. If a key has trading or withdrawal permissions, Keel asks you to replace it.",
      },
      {
        q: "What counts as a risk alert?",
        a: "Anything that crosses a limit you set: one asset growing too large, too much held on one exchange, a stablecoin drifting from its peg, or fees that are unusually high. Each alert states what changed and by how much.",
      },
      {
        q: "What happens when the 14-day trial ends?",
        a: "Your account moves to the Free plan unless you choose a paid one. You are never charged automatically, because the trial does not ask for a card.",
      },
      {
        q: "Does Keel tell me what to buy or sell?",
        a: "No. Keel describes your exposure and tells you when it changes. It does not give recommendations, predictions or financial advice. Decisions stay with you.",
      },
      {
        q: "How does the tax export work?",
        a: "Keel builds one trade history across all connected accounts, applies the cost-basis method you pick, and exports a CSV or PDF per tax year. Always have a qualified professional check your filing.",
      },
      {
        q: "Can I cancel or delete my data?",
        a: "Yes. You can cancel at any time from settings, and deleting your account removes your connected keys and stored history.",
      },
    ],
  },
  finalCta: {
    label: "Start today",
    title: "Find out what you are exposed to.",
    body: "Connect your first exchange in a few minutes. Free for 14 days, no card required.",
  },
  sticky: {
    label: "Free trial signup",
    text: "14 days free",
    cta: "Start free trial",
  },
  footer: {
    navLabel: "Footer",
    disclaimerTitle: "Not financial advice",
    disclaimer:
      "Keel provides information about your own holdings and does not provide financial, investment, legal or tax advice. Crypto assets are volatile and you can lose some or all of your money. Keel is a concept project, not a live service.",
    copyright: "Keel. Concept project.",
  },
} as const;
