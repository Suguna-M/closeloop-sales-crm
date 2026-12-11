import { useMemo, useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui'
import { AddDealModal } from '@/features/deals/components/AddDealModal'
import { DealDetailDrawer } from '@/features/deals/components/DealDetailDrawer'
import { PipelineBoard } from '@/features/deals/components/PipelineBoard'
import { useCrm, useRouter } from '@/hooks/useAppContexts'

export function PipelinePage() {
  const { deals, globalSearch, moveDealStage } = useCrm()
  const { routeState, clearRouteState } = useRouter()

  const [addModalOpen, setAddModalOpen] = useState(false)
  const [highlightedDealId, setHighlightedDealId] = useState('deal_7')
  const [drawerDealId, setDrawerDealId] = useState(null)

  const activeDrawerId = drawerDealId ?? routeState?.openDealId ?? null
  const activeHighlightId = activeDrawerId || highlightedDealId

  const filteredDeals = useMemo(() => {
    const query = globalSearch.trim().toLowerCase()
    if (!query) return deals
    return deals.filter((deal) =>
      `${deal.company} ${deal.title} ${deal.stage} ${deal.owner}`
        .toLowerCase()
        .includes(query),
    )
  }, [deals, globalSearch])

  const activeDeal = useMemo(
    () => deals.find((d) => d.id === activeDrawerId) || null,
    [deals, activeDrawerId],
  )

  return (
    <div>
      <PageHeader
        title="Pipeline"
        actions={
          <Button onClick={() => setAddModalOpen(true)}>+ Add Deal</Button>
        }
      />

      <PipelineBoard
        deals={filteredDeals}
        selectedDealId={activeHighlightId}
        onSelectDeal={(deal) => {
          if (routeState?.openDealId) clearRouteState()
          setHighlightedDealId(deal.id)
          setDrawerDealId(deal.id)
        }}
        onMoveDeal={moveDealStage}
      />

      <AddDealModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
      />

      <DealDetailDrawer
        deal={activeDeal}
        onClose={() => {
          setDrawerDealId(null)
          if (routeState?.openDealId) clearRouteState()
        }}
      />
    </div>
  )
}
