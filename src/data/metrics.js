export const departmentBreakdown = [
  { name: 'Engineering', headcount: 12, budget: 480, agentsDeployed: 34, efficiency: 92, aiAdoption: 94 },
  { name: 'Product', headcount: 4, budget: 180, agentsDeployed: 11, efficiency: 87, aiAdoption: 88 },
  { name: 'Data Science', headcount: 3, budget: 140, agentsDeployed: 14, efficiency: 90, aiAdoption: 96 },
  { name: 'DevOps', headcount: 3, budget: 120, agentsDeployed: 18, efficiency: 94, aiAdoption: 97 },
  { name: 'QA & Testing', headcount: 2, budget: 80, agentsDeployed: 8, efficiency: 85, aiAdoption: 82 },
  { name: 'Security', headcount: 2, budget: 70, agentsDeployed: 5, efficiency: 88, aiAdoption: 78 },
]

export const aiAdoptionCoverage = [
  { month: 'Jul', coverage: 28 },
  { month: 'Aug', coverage: 36 },
  { month: 'Sep', coverage: 44 },
  { month: 'Oct', coverage: 52 },
  { month: 'Nov', coverage: 59 },
  { month: 'Dec', coverage: 65 },
  { month: 'Jan', coverage: 71 },
  { month: 'Feb', coverage: 76 },
  { month: 'Mar', coverage: 81 },
  { month: 'Apr', coverage: 85 },
  { month: 'May', coverage: 89 },
]

export const agentUsageByCategory = [
  { category: 'Code Review', count: 820, growth: 23 },
  { category: 'Testing & QA', count: 640, growth: 31 },
  { category: 'Documentation', count: 510, growth: 18 },
  { category: 'Incident Response', count: 380, growth: 42 },
  { category: 'Deployment', count: 290, growth: 27 },
  { category: 'Security Scanning', count: 210, growth: 35 },
  { category: 'Data Pipeline', count: 170, growth: 19 },
  { category: 'Cost Optimization', count: 130, growth: 44 },
]

export const developmentVelocity = [
  { week: 'W1', withAI: 8, withoutAI: 3 },
  { week: 'W2', withAI: 9, withoutAI: 4 },
  { week: 'W3', withAI: 10, withoutAI: 3 },
  { week: 'W4', withAI: 11, withoutAI: 4 },
  { week: 'W5', withAI: 13, withoutAI: 3 },
  { week: 'W6', withAI: 12, withoutAI: 4 },
  { week: 'W7', withAI: 14, withoutAI: 3 },
  { week: 'W8', withAI: 15, withoutAI: 4 },
  { week: 'W9', withAI: 14, withoutAI: 3 },
  { week: 'W10', withAI: 16, withoutAI: 3 },
  { week: 'W11', withAI: 17, withoutAI: 4 },
  { week: 'W12', withAI: 18, withoutAI: 3 },
]

export const bestAgents = [
  { name: 'PR Reviewer Pro', category: 'Code Review', score: 97, sessions: 3200, savings: '$8.2K/mo', trend: [85, 88, 91, 93, 95, 97] },
  { name: 'Incident Analyst', category: 'DevOps', score: 95, sessions: 2100, savings: '$6.4K/mo', trend: [78, 82, 87, 90, 93, 95] },
  { name: 'Test Generator', category: 'QA', score: 94, sessions: 2800, savings: '$5.1K/mo', trend: [80, 83, 86, 89, 92, 94] },
  { name: 'Docs Writer', category: 'Documentation', score: 92, sessions: 1900, savings: '$3.8K/mo', trend: [75, 79, 83, 87, 90, 92] },
  { name: 'Deploy Guardian', category: 'DevOps', score: 91, sessions: 1600, savings: '$7.1K/mo', trend: [72, 77, 82, 86, 89, 91] },
]

export const tokenEfficiency = [
  { department: 'Engineering', tokensUsed: 1200, costPerTask: 0.12, efficiency: 92, trend: 'improving' },
  { department: 'Product', tokensUsed: 480, costPerTask: 0.09, efficiency: 87, trend: 'improving' },
  { department: 'Data Science', tokensUsed: 840, costPerTask: 0.14, efficiency: 89, trend: 'stable' },
  { department: 'DevOps', tokensUsed: 620, costPerTask: 0.08, efficiency: 94, trend: 'improving' },
  { department: 'QA & Testing', tokensUsed: 390, costPerTask: 0.11, efficiency: 85, trend: 'improving' },
  { department: 'Security', tokensUsed: 240, costPerTask: 0.15, efficiency: 83, trend: 'stable' },
]

export const platformCoverage = [
  { platform: 'Claude Code', teams: 9, sessions: 12400, satisfaction: 96 },
  { platform: 'Cursor', teams: 7, sessions: 8200, satisfaction: 93 },
  { platform: 'VS Code', teams: 6, sessions: 5600, satisfaction: 91 },
  { platform: 'Kiro IDE', teams: 4, sessions: 3800, satisfaction: 94 },
  { platform: 'Gemini CLI', teams: 3, sessions: 2100, satisfaction: 89 },
  { platform: 'GitHub Copilot', teams: 5, sessions: 4700, satisfaction: 90 },
]

export const costSavings = {
  totalMonthlySavings: 42000,
  avgCostPerFeature: 12.40,
  costReduction: 38,
  projectedAnnualSavings: 504000,
}

export const agentCounts = {
  total: 90,
  active: 72,
  published: 23,
  inDevelopment: 18,
  categories: [
    { name: 'Code Review', count: 14 },
    { name: 'Testing', count: 18 },
    { name: 'Documentation', count: 11 },
    { name: 'DevOps', count: 19 },
    { name: 'Security', count: 9 },
    { name: 'Data', count: 12 },
    { name: 'Other', count: 7 },
  ]
}
