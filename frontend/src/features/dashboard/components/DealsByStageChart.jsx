import { Card } from '@/components/ui'
import { ROUTES } from '@/config/constants'
import { useRouter } from '@/hooks/useAppContexts'
import { formatCurrency } from '@/utils/formatters'
import './DealsByStageChart.css'

const CHART_STAGES = ['Qualified', 'Proposal', 'Negotiation', 'Won']

export function DealsByStageChart({ deals }) {
  const { navigate } = useRouter()

  const stageStats = CHART_STAGES.map((stage) => {
    const items = deals.filter((d) => d.stage === stage)
    const totalValue = items.reduce((sum, d) => sum + d.value, 0)
    return {
      stage,
      count: items.length,
      totalValue,
    }
  })

  const maxMetric = Math.max(...stageStats.map((s) => s.totalValue), 1)

  return (
    <Card>
      <h2 className="cl-stage-chart__title">Deals by Stage</h2>
      <div className="cl-stage-chart__bars">
        {stageStats.map((item) => {
          const heightPct = Math.max(
            18,
            Math.round((item.totalValue / maxMetric) * 100),
          )
          const isWon = item.stage === 'Won'

          return (
            <button
              key={item.stage}
              type="button"
              className="cl-stage-chart__col"
              onClick={() =>
                navigate(ROUTES.PIPELINE, { focusStage: item.stage })
              }
            >
              <span className="cl-stage-chart__tooltip">
                {item.count} · {formatCurrency(item.totalValue)}
              </span>
              <div className="cl-stage-chart__bar-wrap">
                <div
                  className={`cl-stage-chart__bar ${isWon ? 'cl-stage-chart__bar--won' : ''}`.trim()}
                  style={{ height: `${heightPct}%` }}
                />
              </div>
              <span className="cl-stage-chart__label">{item.stage}</span>
            </button>
          )
        })}
      </div>
    </Card>
  )
}
