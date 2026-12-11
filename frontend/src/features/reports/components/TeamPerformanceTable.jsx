import { Avatar, Badge } from '@/components/ui'
import { TEAM_OWNERS } from '@/config/constants'
import { formatCurrency, getInitials } from '@/utils/formatters'

export function TeamPerformanceTable({ leads, deals }) {
  const rows = TEAM_OWNERS.map((owner) => {
    const ownerLeads = leads.filter((l) => l.owner === owner)
    const ownerDeals = deals.filter((d) => d.owner === owner)
    const wonDeals = ownerDeals.filter((d) => d.stage === 'Won')
    const closedDeals = ownerDeals.filter(
      (d) => d.stage === 'Won' || d.stage === 'Lost',
    )
    const openPipeline = ownerDeals
      .filter((d) => d.stage !== 'Won' && d.stage !== 'Lost')
      .reduce((sum, d) => sum + d.value, 0)
    const wonRevenue = wonDeals.reduce((sum, d) => sum + d.value, 0)
    const winRate =
      closedDeals.length > 0
        ? Math.round((wonDeals.length / closedDeals.length) * 100)
        : 0

    return {
      owner,
      leadCount: ownerLeads.length,
      openPipeline,
      wonCount: wonDeals.length,
      wonRevenue,
      winRate,
    }
  })

  return (
    <div className="cl-table-card">
      <div
        style={{
          padding: '16px 18px',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <h2 style={{ fontSize: '15px', fontWeight: 600 }}>Team Performance</h2>
      </div>
      <div className="cl-table-scroll">
        <table className="cl-table">
          <thead>
            <tr>
              <th>Rep</th>
              <th>Leads Owned</th>
              <th>Open Pipeline</th>
              <th>Deals Won</th>
              <th>Won Revenue</th>
              <th>Win Rate</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.owner} style={{ cursor: 'default' }}>
                <td className="cl-table__primary-cell">
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <Avatar initials={getInitials(row.owner)} size="sm" />
                    <span>{row.owner}</span>
                  </div>
                </td>
                <td className="tabular-nums">{row.leadCount}</td>
                <td className="tabular-nums">
                  {formatCurrency(row.openPipeline)}
                </td>
                <td className="tabular-nums">{row.wonCount}</td>
                <td className="tabular-nums" style={{ fontWeight: 500 }}>
                  {formatCurrency(row.wonRevenue)}
                </td>
                <td>
                  <Badge
                    variant={row.winRate >= 50 ? 'lavender-soft' : 'danger'}
                  >
                    {row.winRate}%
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
