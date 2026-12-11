import { useState } from 'react'
import { DEAL_STAGES } from '@/config/constants'
import { PipelineColumn } from './PipelineColumn'
import './PipelineBoard.css'

export function PipelineBoard({
  deals,
  selectedDealId,
  onSelectDeal,
  onMoveDeal,
}) {
  const [draggingDealId, setDraggingDealId] = useState(null)

  const handleDragStart = (event, deal) => {
    setDraggingDealId(deal.id)
    event.dataTransfer.setData('text/plain', deal.id)
    event.dataTransfer.effectAllowed = 'move'
  }

  const handleDragEnd = () => {
    setDraggingDealId(null)
  }

  const handleDropDeal = (dealId, targetStage) => {
    setDraggingDealId(null)
    onMoveDeal(dealId, targetStage)
  }

  return (
    <div className="cl-pipeline-board">
      {DEAL_STAGES.map((stage) => (
        <PipelineColumn
          key={stage.id}
          stage={stage}
          deals={deals.filter((d) => d.stage === stage.id)}
          selectedDealId={selectedDealId}
          draggingDealId={draggingDealId}
          onSelectDeal={onSelectDeal}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDropDeal={handleDropDeal}
        />
      ))}
    </div>
  )
}
