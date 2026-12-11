import { useMemo } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui'
import { DownloadIcon } from '@/components/ui/Icons'
import { ROUTES } from '@/config/constants'
import { DealsByStageChart } from '@/features/dashboard/components/DealsByStageChart'
import { KpiCard } from '@/features/dashboard/components/KpiCard'
import { LeadSourceChart } from '@/features/reports/components/LeadSourceChart'
import { TeamPerformanceTable } from '@/features/reports/components/TeamPerformanceTable'
import { useCrm, useRouter } from '@/hooks/useAppContexts'
import { exportToCsv, formatCurrency } from '@/utils/formatters'

export function ReportsPage() {
  const { leads, deals, addToast } = useCrm()
  const { navigate } = useRouter()

  const summary = useMemo(() => {
    const openDeals = deals.filter(
      (d) => d.stage !== 'Won' && d.stage !== 'Lost',
    )
    const wonDeals = deals.filter((d) => d.stage === 'Won')
    const closedDeals = deals.filter(
      (d) => d.stage === 'Won' || d.stage === 'Lost',
    )

    const openPipeline = openDeals.reduce((sum, d) => sum + d.value, 0)
    const wonRevenue = wonDeals.reduce((sum, d) => sum + d.value, 0)
    const winRate =
      closedDeals.length > 0
        ? Math.round((wonDeals.length / closedDeals.length) * 100)
        : 0
    const avgDealSize =
      deals.length > 0
        ? Math.round(
            deals.reduce((sum, d) => sum + d.value, 0) / deals.length,
          )
        : 0

    return { openPipeline, wonRevenue, winRate, avgDealSize }
  }, [deals])

  const handleExport = () => {
    exportToCsv(
      'closeloop-pipeline-report.csv',
      ['Company', 'Stage', 'Value', 'Close Date', 'Owner', 'Contact'],
      deals.map((d) => [
        d.company,
        d.stage,
        d.value,
        d.closeDate,
        d.owner,
        d.contact || '',
      ]),
    )
    addToast('Report exported as CSV')
  }

  return (
    <div className="cl-dashboard">
      <PageHeader
        title="Reports"
        subtitle="Live pipeline velocity, lead attribution, and rep performance."
        actions={
          <Button variant="secondary" onClick={handleExport}>
            <DownloadIcon />
            <span>Export CSV</span>
          </Button>
        }
      />

      <section className="cl-dashboard__kpis" aria-label="Report summary">
        <KpiCard
          label="Open Pipeline"
          value={formatCurrency(summary.openPipeline)}
          onClick={() => navigate(ROUTES.PIPELINE)}
        />
        <KpiCard
          label="Won Revenue"
          value={formatCurrency(summary.wonRevenue)}
          onClick={() => navigate(ROUTES.PIPELINE)}
        />
        <KpiCard
          label="Win Rate"
          value={`${summary.winRate}%`}
          onClick={() => navigate(ROUTES.PIPELINE)}
        />
        <KpiCard
          label="Avg Deal Size"
          value={formatCurrency(summary.avgDealSize)}
          onClick={() => navigate(ROUTES.PIPELINE)}
        />
      </section>

      <section className="cl-dashboard__mid">
        <DealsByStageChart deals={deals} />
        <LeadSourceChart leads={leads} />
      </section>

      <TeamPerformanceTable leads={leads} deals={deals} />
    </div>
  )
}
