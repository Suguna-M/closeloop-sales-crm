import { useMemo, useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui'
import { AddLeadModal } from '@/features/leads/components/AddLeadModal'
import { LeadDetailDrawer } from '@/features/leads/components/LeadDetailDrawer'
import { LeadsFilterBar } from '@/features/leads/components/LeadsFilterBar'
import { LeadsPagination } from '@/features/leads/components/LeadsPagination'
import { LeadsTable } from '@/features/leads/components/LeadsTable'
import { useCrm, useRouter } from '@/hooks/useAppContexts'

const PAGE_SIZE = 6

function matchesScoreRange(score, range) {
  if (range === 'high') return score >= 80
  if (range === 'medium') return score >= 50 && score < 80
  if (range === 'low') return score < 50
  return true
}

export function LeadsPage() {
  const { leads, globalSearch } = useCrm()
  const { routeState, clearRouteState } = useRouter()

  const [statusFilter, setStatusFilter] = useState('all')
  const [sourceFilter, setSourceFilter] = useState('all')
  const [scoreFilter, setScoreFilter] = useState('all')
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null })
  const [page, setPage] = useState(1)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [selectedLeadId, setSelectedLeadId] = useState(null)

  const activeLeadId = selectedLeadId ?? routeState?.openLeadId ?? null

  const filteredLeads = useMemo(() => {
    const query = globalSearch.trim().toLowerCase()
    const filtered = leads.filter((lead) => {
      if (statusFilter !== 'all' && lead.status !== statusFilter) return false
      if (sourceFilter !== 'all' && lead.source !== sourceFilter) return false
      if (!matchesScoreRange(lead.score, scoreFilter)) return false
      if (query) {
        const hay =
          `${lead.name} ${lead.company} ${lead.owner} ${lead.source} ${lead.status}`.toLowerCase()
        if (!hay.includes(query)) return false
      }
      return true
    })

    if (!sortConfig.key) return filtered

    return [...filtered].sort((a, b) => {
      const aVal = a[sortConfig.key]
      const bVal = b[sortConfig.key]
      const cmp =
        typeof aVal === 'number'
          ? aVal - bVal
          : String(aVal).localeCompare(String(bVal))
      return sortConfig.direction === 'asc' ? cmp : -cmp
    })
  }, [leads, statusFilter, sourceFilter, scoreFilter, globalSearch, sortConfig])

  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const paginatedLeads = filteredLeads.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  )

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === activeLeadId) || null,
    [leads, activeLeadId],
  )

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key !== key) return { key, direction: 'asc' }
      if (prev.direction === 'asc') return { key, direction: 'desc' }
      return { key: null, direction: null }
    })
  }

  const resetFilters = () => {
    setStatusFilter('all')
    setSourceFilter('all')
    setScoreFilter('all')
    setPage(1)
  }

  return (
    <div>
      <PageHeader
        title="Leads"
        actions={
          <Button onClick={() => setAddModalOpen(true)}>+ Add Lead</Button>
        }
      />

      <LeadsFilterBar
        statusFilter={statusFilter}
        sourceFilter={sourceFilter}
        scoreFilter={scoreFilter}
        onStatusChange={(val) => {
          setStatusFilter(val)
          setPage(1)
        }}
        onSourceChange={(val) => {
          setSourceFilter(val)
          setPage(1)
        }}
        onScoreChange={(val) => {
          setScoreFilter(val)
          setPage(1)
        }}
        onReset={resetFilters}
      />

      <LeadsTable
        leads={paginatedLeads}
        sortConfig={sortConfig}
        onSort={handleSort}
        onSelectLead={(lead) => {
          if (routeState?.openLeadId) clearRouteState()
          setSelectedLeadId(lead.id)
        }}
        onResetFilters={resetFilters}
      />

      <LeadsPagination
        page={safePage}
        pageSize={PAGE_SIZE}
        totalItems={filteredLeads.length}
        onPageChange={setPage}
      />

      <AddLeadModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
      />

      <LeadDetailDrawer
        lead={selectedLead}
        onClose={() => {
          setSelectedLeadId(null)
          if (routeState?.openLeadId) clearRouteState()
        }}
      />
    </div>
  )
}
