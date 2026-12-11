import { useMemo, useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button, Select } from '@/components/ui'
import { AddCompanyModal } from '@/features/companies/components/AddCompanyModal'
import { CompaniesGrid } from '@/features/companies/components/CompaniesGrid'
import { CompanyDetailDrawer } from '@/features/companies/components/CompanyDetailDrawer'
import { useCrm, useRouter } from '@/hooks/useAppContexts'

export function CompaniesPage() {
  const { companies, deals, globalSearch } = useCrm()
  const { routeState, clearRouteState } = useRouter()

  const [industryFilter, setIndustryFilter] = useState('all')
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [selectedCompanyId, setSelectedCompanyId] = useState(null)

  const activeCompanyId = selectedCompanyId ?? routeState?.openCompanyId ?? null

  const industryOptions = useMemo(() => {
    const list = Array.from(new Set(companies.map((c) => c.industry))).sort()
    return [
      { value: 'all', label: 'All Industries' },
      ...list.map((ind) => ({ value: ind, label: ind })),
    ]
  }, [companies])

  const filteredCompanies = useMemo(() => {
    const query = globalSearch.trim().toLowerCase()
    return companies.filter((company) => {
      if (industryFilter !== 'all' && company.industry !== industryFilter) {
        return false
      }
      if (query) {
        const hay =
          `${company.name} ${company.industry} ${company.location}`.toLowerCase()
        if (!hay.includes(query)) return false
      }
      return true
    })
  }, [companies, industryFilter, globalSearch])

  const selectedCompany = useMemo(
    () => companies.find((c) => c.id === activeCompanyId) || null,
    [companies, activeCompanyId],
  )

  return (
    <div>
      <PageHeader
        title="Companies"
        actions={
          <Button onClick={() => setAddModalOpen(true)}>+ Add Company</Button>
        }
      />

      <div className="cl-filter-bar">
        <Select
          aria-label="Filter companies by industry"
          value={industryFilter}
          options={industryOptions}
          onChange={(e) => setIndustryFilter(e.target.value)}
        />
        {industryFilter !== 'all' && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIndustryFilter('all')}
          >
            Reset filter
          </Button>
        )}
      </div>

      <CompaniesGrid
        companies={filteredCompanies}
        deals={deals}
        onSelectCompany={(company) => {
          if (routeState?.openCompanyId) clearRouteState()
          setSelectedCompanyId(company.id)
        }}
      />

      <AddCompanyModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
      />

      <CompanyDetailDrawer
        company={selectedCompany}
        onClose={() => {
          setSelectedCompanyId(null)
          if (routeState?.openCompanyId) clearRouteState()
        }}
      />
    </div>
  )
}
