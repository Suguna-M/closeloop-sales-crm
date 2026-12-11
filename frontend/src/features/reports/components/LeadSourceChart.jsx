import { Card } from '@/components/ui'
import { LEAD_SOURCES } from '@/config/constants'
import './ReportsCharts.css'

export function LeadSourceChart({ leads }) {
  const counts = LEAD_SOURCES.map((source) => {
    const matched = leads.filter((l) => l.source === source)
    const avgScore =
      matched.length > 0
        ? Math.round(
            matched.reduce((sum, l) => sum + l.score, 0) / matched.length,
          )
        : 0
    return {
      source,
      count: matched.length,
      avgScore,
    }
  }).sort((a, b) => b.count - a.count)

  const maxCount = Math.max(...counts.map((c) => c.count), 1)

  return (
    <Card>
      <h2 style={{ fontSize: '15px', fontWeight: 600 }}>Leads by Source</h2>
      <div className="cl-report-bars">
        {counts.map((item, idx) => (
          <div key={item.source} className="cl-report-bar__row">
            <div className="cl-report-bar__meta">
              <span className="cl-report-bar__label">{item.source}</span>
              <span className="cl-report-bar__val">
                {item.count} leads · Avg score {item.avgScore}
              </span>
            </div>
            <div className="cl-report-bar__track">
              <div
                className={`cl-report-bar__fill ${idx === 0 ? 'cl-report-bar__fill--primary' : ''}`.trim()}
                style={{ width: `${Math.round((item.count / maxCount) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
