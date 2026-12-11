import { Badge } from '@/components/ui'
import './KpiCard.css'

export function KpiCard({ label, value, badgeVariant, onClick }) {
  return (
    <button type="button" className="cl-kpi-card" onClick={onClick}>
      <span className="cl-kpi-card__label">{label}</span>
      {badgeVariant ? (
        <Badge variant={badgeVariant} shape="circle">
          {value}
        </Badge>
      ) : (
        <span className="cl-kpi-card__value">{value}</span>
      )}
    </button>
  )
}
