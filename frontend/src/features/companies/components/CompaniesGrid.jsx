import { Badge, Card, EmptyState } from '@/components/ui'
import { formatCurrency } from '@/utils/formatters'
import './CompaniesGrid.css'

export function CompaniesGrid({ companies, deals, onSelectCompany }) {
  if (companies.length === 0) {
    return (
      <Card>
        <EmptyState
          title="No companies match your filter"
          description="Try another industry filter or add a new company."
        />
      </Card>
    )
  }

  return (
    <div className="cl-companies-grid">
      {companies.map((company) => {
        const companyDeals = deals.filter(
          (d) => d.company.toLowerCase() === company.name.toLowerCase(),
        )
        const totalValue = companyDeals.reduce((sum, d) => sum + d.value, 0)

        return (
          <button
            key={company.id}
            type="button"
            className="cl-company-card"
            onClick={() => onSelectCompany(company)}
          >
            <div className="cl-company-card__top">
              <div>
                <div className="cl-company-card__name">{company.name}</div>
                <div className="cl-company-card__loc">
                  {company.location} · {company.size} employees
                </div>
              </div>
              <Badge variant="lavender-soft">{company.industry}</Badge>
            </div>

            <div className="cl-company-card__stats">
              <span>
                {companyDeals.length}{' '}
                {companyDeals.length === 1 ? 'deal' : 'deals'}
              </span>
              <span className="cl-company-card__value">
                {formatCurrency(totalValue)}
              </span>
            </div>
          </button>
        )
      })}
    </div>
  )
}
