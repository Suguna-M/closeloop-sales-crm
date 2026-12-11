import { formatCurrency } from '@/utils/formatters'
import './DealCard.css'

export function DealCard({
  deal,
  isSelected,
  isClosed,
  isDragging,
  onSelect,
  onDragStart,
  onDragEnd,
}) {
  const datePrefix = isClosed ? 'Closed' : 'Close'

  return (
    <button
      type="button"
      draggable
      onDragStart={(e) => onDragStart(e, deal)}
      onDragEnd={onDragEnd}
      onClick={() => onSelect(deal)}
      className={[
        'cl-deal-card',
        isSelected ? 'cl-deal-card--selected' : '',
        isDragging ? 'cl-deal-card--dragging' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        className={`cl-deal-card__company ${deal.stage === 'Lost' ? 'cl-deal-card__company--lost' : ''}`.trim()}
      >
        {deal.company}
      </span>
      <span className="cl-deal-card__value">{formatCurrency(deal.value)}</span>
      <span className="cl-deal-card__date">
        {datePrefix} {deal.closeDate}
      </span>
    </button>
  )
}
