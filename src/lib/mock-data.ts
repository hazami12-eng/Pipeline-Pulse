export const kpiData = {
  totalDeals: 248,
  conversionRate: 32.5,
  avgDealDuration: 18,
  stuckDeals: 14,
  totalDealsChange: 12,
  conversionRateChange: -3.2,
  avgDealDurationChange: -2,
  stuckDealsChange: 4,
};

export const pipelineStages = [
  { name: "Lead", deals: 82, value: 410000, health: "healthy" as const },
  { name: "Qualified", deals: 54, value: 680000, health: "healthy" as const },
  { name: "Proposal", deals: 38, value: 920000, health: "warning" as const },
  { name: "Negotiation", deals: 22, value: 1100000, health: "critical" as const },
  { name: "Closed Won", deals: 52, value: 2600000, health: "healthy" as const },
];

export const weeklyTrends = [
  { week: "W1", created: 18, closed: 8, conversion: 34 },
  { week: "W2", created: 22, closed: 12, conversion: 36 },
  { week: "W3", created: 15, closed: 9, conversion: 33 },
  { week: "W4", created: 28, closed: 14, conversion: 38 },
  { week: "W5", created: 20, closed: 7, conversion: 30 },
  { week: "W6", created: 25, closed: 11, conversion: 32 },
  { week: "W7", created: 30, closed: 15, conversion: 35 },
  { week: "W8", created: 24, closed: 10, conversion: 29 },
];

export const aiInsights = [
  {
    id: 1,
    type: "warning" as const,
    title: "Negotiation Stage Bottleneck",
    description: "Deals in the Negotiation stage are stuck for an average of 23 days — 64% longer than your target.",
    impact: "high",
  },
  {
    id: 2,
    type: "critical" as const,
    title: "Conversion Rate Declining",
    description: "Conversion rate dropped by 12% compared to last week. Qualified-to-Proposal conversion is the weakest link.",
    impact: "high",
  },
  {
    id: 3,
    type: "success" as const,
    title: "Strong Lead Generation",
    description: "Lead creation is up 18% this week. Marketing campaigns are driving quality inbound traffic.",
    impact: "medium",
  },
  {
    id: 4,
    type: "info" as const,
    title: "Follow-up Reminder",
    description: "8 deals in Proposal stage haven't had activity in 7+ days. Consider scheduling follow-ups.",
    impact: "medium",
  },
];

export const alerts = [
  {
    id: 1,
    type: "stuck" as const,
    dealName: "Enterprise Cloud Migration",
    value: 185000,
    stage: "Negotiation",
    daysInactive: 21,
    owner: "Sarah Chen",
  },
  {
    id: 2,
    type: "at-risk" as const,
    dealName: "Global SaaS Platform Deal",
    value: 320000,
    stage: "Proposal",
    daysInactive: 16,
    owner: "James Miller",
  },
  {
    id: 3,
    type: "stuck" as const,
    dealName: "Data Analytics Suite",
    value: 95000,
    stage: "Qualified",
    daysInactive: 18,
    owner: "Maria Lopez",
  },
  {
    id: 4,
    type: "at-risk" as const,
    dealName: "Healthcare Integration",
    value: 250000,
    stage: "Negotiation",
    daysInactive: 14,
    owner: "David Park",
  },
];

export const reports = [
  { id: 1, title: "Weekly Pipeline Report", date: "2026-03-22", status: "ready" as const, type: "Pipeline Health" },
  { id: 2, title: "Conversion Analysis", date: "2026-03-15", status: "ready" as const, type: "Conversion" },
  { id: 3, title: "Deal Velocity Report", date: "2026-03-08", status: "ready" as const, type: "Velocity" },
  { id: 4, title: "Weekly Pipeline Report", date: "2026-03-01", status: "ready" as const, type: "Pipeline Health" },
  { id: 5, title: "Quarterly Summary Q1", date: "2026-02-28", status: "ready" as const, type: "Quarterly" },
  { id: 6, title: "Weekly Pipeline Report", date: "2026-02-22", status: "generating" as const, type: "Pipeline Health" },
];

export const integrations = [
  { id: "hubspot", name: "HubSpot", description: "CRM & Sales Pipeline", status: "connected" as const, lastSync: "2 minutes ago", icon: "🟠" },
  { id: "salesforce", name: "Salesforce", description: "Enterprise CRM", status: "disconnected" as const, lastSync: null, icon: "☁️" },
  { id: "slack", name: "Slack", description: "Team Notifications", status: "connected" as const, lastSync: "Just now", icon: "💬" },
  { id: "gmail", name: "Gmail", description: "Email Tracking", status: "disconnected" as const, lastSync: null, icon: "✉️" },
];
