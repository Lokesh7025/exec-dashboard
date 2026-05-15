import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const report = {
  agent: 'PR Reviewer Pro',
  period: 'Apr 28 - May 15, 2026',
  sessionsAnalyzed: 142,
  uniqueUsers: 18,

  atAGlance: {
    health: 'healthy',
    whatsWorking: 'Agent catches 94% of code quality issues before human review, reducing review cycles by 2.1x on average.',
    whatsHindering: 'File-not-found errors spike when developers work on newly created files that haven\'t been committed yet.',
    quickWin: 'Add a pre-review git status check to skip uncommitted files and reduce error rate by ~35%.',
    ambitiousWorkflow: 'Could auto-generate fix suggestions for common lint violations, saving an estimated 6 hours/week across the team.',
  },

  metrics: {
    sessions: 142,
    uniqueUsers: 18,
    totalTokens: '2.4M',
    toolCalls: 1840,
    avgDuration: '3.2 min',
    successRate: '94.6%',
  },

  coverageGaps: [
    { area: 'Integration Tests', coverage: 34, risk: 'high', impact: 'Breaking changes reach staging 2x more often in untested integration paths' },
    { area: 'Error Handling', coverage: 52, risk: 'medium', impact: 'Unhandled edge cases cause 12% of production incidents' },
    { area: 'API Validation', coverage: 61, risk: 'medium', impact: 'Malformed requests pass through, increasing downstream error rates' },
    { area: 'Auth Flows', coverage: 78, risk: 'low', impact: 'Minor gaps in token refresh paths, low frequency triggers' },
    { area: 'Core Business Logic', coverage: 91, risk: 'low', impact: 'Well covered, minimal regression risk' },
  ],

  whatWorks: [
    { title: 'Consistent code style enforcement', description: 'Detects 98% of style violations with zero false positives across 3 languages.' },
    { title: 'Security vulnerability detection', description: 'Flagged 7 potential injection vectors in the past 2 weeks that passed linting.' },
    { title: 'Context-aware suggestions', description: 'Understands project conventions and suggests fixes aligned with existing patterns.' },
  ],

  frictionAnalysis: [
    { title: 'File not found errors', severity: 'high', evidence: '23 occurrences in 142 sessions (16%)', impact: 'Agent retries 3-4 times, wasting ~800 tokens per incident', suggestion: 'Add git status pre-check' },
    { title: 'Large file timeouts', severity: 'medium', evidence: '8 sessions timed out on files >2000 lines', impact: 'Developers must manually split the review, losing ~4 min each time', suggestion: 'Chunk files >1500 lines before analysis' },
    { title: 'Stale context in long sessions', severity: 'low', evidence: '5 sessions showed declining accuracy after 20+ tool calls', impact: 'Quality drops from 94% to 78% in extended sessions', suggestion: 'Auto-summarize context at 15 tool calls' },
  ],

  suggestions: [
    { title: 'Add git status pre-check hook', priority: 'high', action: 'Add a PreToolUse hook that runs git status and skips files not yet tracked', why: 'Eliminates 16% of all errors', impact: 'Save ~3,200 tokens/day, reduce errors by 35%', confidence: 'high' },
    { title: 'Enable file chunking for large reviews', priority: 'high', action: 'Split files over 1500 lines into logical chunks before sending to the agent', why: 'Prevents 8 timeouts/week', impact: 'Recover 32 min/week of developer wait time', confidence: 'high' },
    { title: 'Add context summarization at turn 15', priority: 'medium', action: 'Insert an auto-summarize step that compresses prior context after 15 tool calls', why: 'Maintains accuracy in long sessions', impact: 'Keep quality above 90% in all sessions', confidence: 'medium' },
    { title: 'Cache common lint rule explanations', priority: 'low', action: 'Pre-load top 20 lint rule descriptions as system context to avoid re-explaining', why: 'Reduces redundant token usage by 12%', impact: 'Save ~$18/month in token costs', confidence: 'medium' },
  ],

  costAnalysis: {
    totalCost: 48.60,
    costPerSession: 0.34,
    cacheEfficiency: 42,
    tokensSaved: '1.1M',
    opportunities: [
      { title: 'Improve cache hit rate', savings: '~28% cost reduction', description: 'Restructure system prompts to maximize prefix caching across sessions' },
      { title: 'Skip trivial files', savings: '~15% fewer tokens', description: 'Auto-skip generated files, lock files, and vendor directories' },
    ]
  },

  toolUsage: [
    { tool: 'Read', calls: 620, errors: 23, errorRate: 3.7 },
    { tool: 'Grep', calls: 412, errors: 2, errorRate: 0.5 },
    { tool: 'Bash', calls: 318, errors: 41, errorRate: 12.9 },
    { tool: 'Edit', calls: 284, errors: 8, errorRate: 2.8 },
    { tool: 'Write', calls: 142, errors: 3, errorRate: 2.1 },
    { tool: 'Glob', calls: 64, errors: 0, errorRate: 0 },
  ],

  timeSaved: {
    hoursPerWeek: 26,
    tokensAvoided: '840K',
    featuresCycleFaster: '2.1x',
    reviewCyclesEliminated: 68,
  }
}

export default function InsightsReport() {
  const [expandedSection, setExpandedSection] = useState(null)

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <div>
      {/* Report Header */}
      <div className="card" style={{ marginBottom: 24, borderLeft: '4px solid var(--success)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--ink-muted)', marginBottom: 4 }}>
              Observal Agent Insights
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginBottom: 4 }}>{report.agent}</div>
            <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
              {report.period} · {report.sessionsAnalyzed} sessions analyzed · {report.uniqueUsers} users
            </div>
          </div>
          <div className={`badge badge-success`} style={{ fontSize: 13, padding: '8px 14px' }}>
            {report.atAGlance.health === 'healthy' ? '● Healthy' : report.atAGlance.health === 'mixed' ? '● Mixed' : '● Concerning'}
          </div>
        </div>
      </div>

      {/* At a Glance */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <div className="card" style={{ borderTop: '3px solid var(--success)', padding: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--success)', textTransform: 'uppercase', marginBottom: 8 }}>What's Working</div>
          <div style={{ fontSize: 13, lineHeight: 1.5 }}>{report.atAGlance.whatsWorking}</div>
        </div>
        <div className="card" style={{ borderTop: '3px solid var(--warning)', padding: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--warning)', textTransform: 'uppercase', marginBottom: 8 }}>What's Hindering</div>
          <div style={{ fontSize: 13, lineHeight: 1.5 }}>{report.atAGlance.whatsHindering}</div>
        </div>
        <div className="card" style={{ borderTop: '3px solid var(--accent)', padding: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 8 }}>Quick Win</div>
          <div style={{ fontSize: 13, lineHeight: 1.5 }}>{report.atAGlance.quickWin}</div>
        </div>
        <div className="card" style={{ borderTop: '3px solid var(--plum)', padding: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--plum)', textTransform: 'uppercase', marginBottom: 8 }}>Ambitious Workflow</div>
          <div style={{ fontSize: 13, lineHeight: 1.5 }}>{report.atAGlance.ambitiousWorkflow}</div>
        </div>
      </div>

      {/* Key Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12, marginBottom: 24 }}>
        {Object.entries(report.metrics).map(([key, value]) => (
          <div key={key} className="card" style={{ textAlign: 'center', padding: '16px 12px' }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--ink)' }}>{value}</div>
            <div style={{ fontSize: 11, color: 'var(--ink-muted)', textTransform: 'capitalize', marginTop: 4 }}>
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </div>
          </div>
        ))}
      </div>

      {/* Coverage Gaps */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div>
            <div className="card-title">Coverage Gaps Detected</div>
            <div className="card-subtitle">Areas where agent analysis identified insufficient test/validation coverage</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {report.coverageGaps.map((gap, i) => (
            <motion.div
              key={i}
              onClick={() => toggleSection(`gap-${i}`)}
              whileHover={{ scale: 1.005 }}
              style={{
                padding: '14px 18px',
                background: 'var(--bg-elevated)',
                borderRadius: 10,
                cursor: 'pointer',
                borderLeft: `4px solid ${gap.risk === 'high' ? 'var(--rose)' : gap.risk === 'medium' ? 'var(--warning)' : 'var(--success)'}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{gap.area}</span>
                  <span className={`badge ${gap.risk === 'high' ? 'badge-warning' : gap.risk === 'medium' ? 'badge-accent' : 'badge-success'}`}>
                    {gap.risk} risk
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div className="progress-bar" style={{ width: 100 }}>
                    <div className="progress-fill" style={{
                      width: `${gap.coverage}%`,
                      background: gap.coverage > 75 ? 'var(--success)' : gap.coverage > 50 ? 'var(--warning)' : 'var(--rose)',
                    }} />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, minWidth: 36 }}>{gap.coverage}%</span>
                </div>
              </div>

              <AnimatePresence>
                {expandedSection === `gap-${i}` && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border)', fontSize: 13, color: 'var(--ink-muted)' }}>
                      <strong style={{ color: 'var(--ink)' }}>Impact:</strong> {gap.impact}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* What Works Well */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">What Works Well</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {report.whatWorks.map((item, i) => (
              <div key={i} style={{ padding: '12px 14px', background: 'var(--success-light)', borderRadius: 8 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--success)', marginBottom: 4 }}>{item.title}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{item.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Friction Analysis */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Where Things Go Wrong</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {report.frictionAnalysis.map((item, i) => (
              <div key={i} style={{
                padding: '12px 14px',
                background: item.severity === 'high' ? 'var(--rose-light)' : item.severity === 'medium' ? 'var(--warning-light)' : 'var(--bg-elevated)',
                borderRadius: 8,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, fontSize: 13, color: item.severity === 'high' ? 'var(--rose)' : item.severity === 'medium' ? 'var(--warning)' : 'var(--ink-muted)' }}>
                    {item.title}
                  </span>
                  <span className={`badge ${item.severity === 'high' ? 'badge-warning' : 'badge-accent'}`} style={{ fontSize: 10 }}>
                    {item.severity}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{item.evidence}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actionable Suggestions */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div>
            <div className="card-title">Actionable Suggestions</div>
            <div className="card-subtitle">Ranked by priority and expected impact. Click to expand.</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {report.suggestions.map((s, i) => (
            <motion.div
              key={i}
              onClick={() => toggleSection(`sug-${i}`)}
              whileHover={{ scale: 1.005 }}
              style={{
                padding: '14px 18px',
                background: 'var(--bg-elevated)',
                borderRadius: 10,
                cursor: 'pointer',
                borderLeft: `4px solid ${s.priority === 'high' ? 'var(--accent)' : s.priority === 'medium' ? 'var(--warning)' : 'var(--ink-faint)'}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-faint)', fontWeight: 600 }}>#{i + 1}</span>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{s.title}</span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span className={`badge ${s.priority === 'high' ? 'badge-accent' : 'badge-warning'}`}>{s.priority}</span>
                  <span className="badge badge-success">{s.confidence} confidence</span>
                </div>
              </div>

              <AnimatePresence>
                {expandedSection === `sug-${i}` && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)', fontSize: 13 }}>
                      <div style={{ marginBottom: 8 }}>
                        <span style={{ color: 'var(--ink-muted)' }}>Action: </span>
                        <span style={{ fontWeight: 500 }}>{s.action}</span>
                      </div>
                      <div style={{ marginBottom: 8 }}>
                        <span style={{ color: 'var(--ink-muted)' }}>Why: </span>
                        <span>{s.why}</span>
                      </div>
                      <div style={{ padding: '8px 12px', background: 'var(--success-light)', borderRadius: 6, fontWeight: 600, color: 'var(--success)' }}>
                        Expected impact: {s.impact}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Cost & Token Efficiency */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Cost and Token Efficiency</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 16 }}>
            <div style={{ padding: 14, background: 'var(--bg-elevated)', borderRadius: 8, textAlign: 'center' }}>
              <div style={{ fontSize: 20, fontWeight: 700 }}>${report.costAnalysis.totalCost}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>Total cost (2 weeks)</div>
            </div>
            <div style={{ padding: 14, background: 'var(--bg-elevated)', borderRadius: 8, textAlign: 'center' }}>
              <div style={{ fontSize: 20, fontWeight: 700 }}>${report.costAnalysis.costPerSession}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>Per session</div>
            </div>
            <div style={{ padding: 14, background: 'var(--bg-elevated)', borderRadius: 8, textAlign: 'center' }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--success)' }}>{report.costAnalysis.cacheEfficiency}%</div>
              <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>Cache efficiency</div>
            </div>
            <div style={{ padding: 14, background: 'var(--bg-elevated)', borderRadius: 8, textAlign: 'center' }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent)' }}>{report.costAnalysis.tokensSaved}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>Tokens saved via cache</div>
            </div>
          </div>

          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-muted)', marginBottom: 8 }}>Optimization Opportunities</div>
          {report.costAnalysis.opportunities.map((opp, i) => (
            <div key={i} style={{ padding: '10px 12px', background: 'var(--accent-light)', borderRadius: 6, marginBottom: 8, fontSize: 12 }}>
              <div style={{ fontWeight: 600, color: 'var(--accent-dark)' }}>{opp.title} ({opp.savings})</div>
              <div style={{ color: 'var(--ink-muted)', marginTop: 2 }}>{opp.description}</div>
            </div>
          ))}
        </div>

        {/* Tool Usage */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Tool Usage Breakdown</div>
          </div>

          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={report.toolUsage} layout="vertical" margin={{ left: 10, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
              <XAxis type="number" style={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="tool" width={50} style={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)' }} />
              <Bar dataKey="calls" name="Calls" fill="var(--accent)" radius={[0, 4, 4, 0]} barSize={14} />
              <Bar dataKey="errors" name="Errors" fill="var(--rose)" radius={[0, 4, 4, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Time Saved Summary */}
      <div className="card" style={{ background: 'var(--accent-light)', border: '1px solid var(--accent)' }}>
        <div style={{ textAlign: 'center', padding: '12px 0' }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-dark)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 }}>
            How This Report Saves You Time and Money
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--accent-dark)' }}>{report.timeSaved.hoursPerWeek}h</div>
              <div style={{ fontSize: 12, color: 'var(--accent-dark)' }}>Developer hours saved/week</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--accent-dark)' }}>{report.timeSaved.tokensAvoided}</div>
              <div style={{ fontSize: 12, color: 'var(--accent-dark)' }}>Wasted tokens avoided</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--accent-dark)' }}>{report.timeSaved.featuresCycleFaster}</div>
              <div style={{ fontSize: 12, color: 'var(--accent-dark)' }}>Faster feature delivery</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--accent-dark)' }}>{report.timeSaved.reviewCyclesEliminated}</div>
              <div style={{ fontSize: 12, color: 'var(--accent-dark)' }}>Review cycles eliminated</div>
            </div>
          </div>
          <div style={{ marginTop: 16, fontSize: 13, color: 'var(--accent-dark)', maxWidth: 600, margin: '16px auto 0' }}>
            By identifying coverage gaps, fixing friction points, and optimizing token usage, teams ship features faster with fewer bugs and lower costs. Each insight directly translates to developer time recovered and tokens not wasted.
          </div>
        </div>
      </div>
    </div>
  )
}
