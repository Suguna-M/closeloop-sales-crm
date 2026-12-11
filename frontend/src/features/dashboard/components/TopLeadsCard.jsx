import { Badge, Card } from '@/components/ui'
import { ROUTES } from '@/config/constants'
import { useRouter } from '@/hooks/useAppContexts'
import { getScoreVariant } from '@/utils/formatters'
import './TopLeadsCard.css'

export function TopLeadsCard({ leads }) {
  const { navigate } = useRouter()

  const topLeads = [...leads].sort((a, b) => b.score - a.score).slice(0, 3)

  return (
    <Card>
      <h2 className="cl-topleads__title">Top Leads by Score</h2>
      <div className="cl-topleads__grid">
        {topLeads.map((lead) => (
          <button
            key={lead.id}
            type="button"
            className="cl-topleads__pill"
            onClick={() => navigate(ROUTES.LEADS, { openLeadId: lead.id })}
          >
            <span className="cl-topleads__label">
              {lead.name} — {lead.company}
            </span>
            <Badge variant={getScoreVariant(lead.score)} shape="score">
              {lead.score}
            </Badge>
          </button>
        ))}
      </div>
    </Card>
  )
}
