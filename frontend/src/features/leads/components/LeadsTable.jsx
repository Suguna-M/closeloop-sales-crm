import { Badge, Button, EmptyState } from '@/components/ui'
import { SortIcon } from '@/components/ui/Icons'
import { getScoreVariant } from '@/utils/formatters'
import './LeadsTable.css'

const COLUMNS = [
  { key: 'name', label: 'Name' },
  { key: 'company', label: 'Company' },
  { key: 'source', label: 'Source' },
  { key: 'score', label: 'Score' },
  { key: 'owner', label: 'Owner' },
  { key: 'lastContact', label: 'Last Contact' },
  { key: 'status', label: 'Status' },
]

function getStatusBadgeVariant(status) {
  if (status === 'Qualified') return 'lavender-soft'
  if (status === 'Lost') return 'danger'
  return 'neutral'
}

export function LeadsTable({
  leads,
  sortConfig,
  onSort,
  onSelectLead,
  onResetFilters,
}) {
  if (leads.length === 0) {
    return (
      <div className="cl-table-card">
        <EmptyState
          title="No leads match your filters"
          description="Try adjusting your search query or filter selections."
          action={
            onResetFilters && (
              <Button variant="secondary" size="sm" onClick={onResetFilters}>
                Clear filters
              </Button>
            )
          }
        />
      </div>
    )
  }

  return (
    <div className="cl-table-card">
      <div className="cl-table-scroll">
        <table className="cl-table">
          <thead>
            <tr>
              {COLUMNS.map((col) => (
                <th key={col.key}>
                  <button
                    type="button"
                    className="cl-table__sort-btn"
                    onClick={() => onSort(col.key)}
                  >
                    <span>{col.label}</span>
                    <SortIcon
                      direction={
                        sortConfig.key === col.key ? sortConfig.direction : null
                      }
                    />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr
                key={lead.id}
                onClick={() => onSelectLead(lead)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectLead(lead)
                  }
                }}
              >
                <td className="cl-table__primary-cell">{lead.name}</td>
                <td className="cl-table__company-cell">{lead.company}</td>
                <td>{lead.source}</td>
                <td>
                  <Badge variant={getScoreVariant(lead.score)} shape="score">
                    {lead.score}
                  </Badge>
                </td>
                <td>{lead.owner}</td>
                <td className="cl-table__date-cell">{lead.lastContact}</td>
                <td>
                  <Badge variant={getStatusBadgeVariant(lead.status)}>
                    {lead.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
