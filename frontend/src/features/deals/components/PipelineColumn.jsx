import { useState } from 'react'
import { formatCurrency } from '@/utils/formatters'
import { DealCard } from './DealCard'
import './PipelineColumn.css'

export function PipelineColumn({
  stage,
  deals,
  selectedDealId,
  draggingDealId,
  onSelectDeal,
  onDragStart,
  onDragEnd,
  onDropDeal,
}) {
  const [isDragOver, setIsDragOver] = useState(false)
  const totalValue = deals.reduce((sum, d) => sum + d.value, 0)

  const handleDragOver = (event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    if (!isDragOver) setIsDragOver(true)
  }

  const handleDragLeave = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsDragOver(false)
    }
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragOver(false)
    const dealId = event.dataTransfer.getData('text/plain')
    if (dealId) {
      onDropDeal(dealId, stage.id)
    }
  }

  return (
    <section
      className={`cl-pipeline-col ${isDragOver ? 'cl-pipeline-col--over' : ''}`.trim()}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      aria-label={`${stage.label} stage`}
    >
      <div className="cl-pipeline-col__header">
        <h2 className="cl-pipeline-col__title">{stage.label}</h2>
        <span className="cl-pipeline-col__meta">
          ({deals.length}) {formatCurrency(totalValue)}
        </span>
      </div>

      <div className="cl-pipeline-col__list">
        {deals.length === 0 ? (
          <div className="cl-pipeline-col__empty">Drop deal here</div>
        ) : (
          deals.map((deal) => (
            <DealCard
              key={deal.id}
              deal={deal}
              isClosed={stage.isClosed}
              isSelected={selectedDealId === deal.id}
              isDragging={draggingDealId === deal.id}
              onSelect={onSelectDeal}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          ))
        )}
      </div>
    </section>
  )
}
