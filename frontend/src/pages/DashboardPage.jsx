import { useMemo } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { ROUTES } from '@/config/constants'
import { DealsByStageChart } from '@/features/dashboard/components/DealsByStageChart'
import { FollowUpsCard } from '@/features/dashboard/components/FollowUpsCard'
import { KpiCard } from '@/features/dashboard/components/KpiCard'
import { TopLeadsCard } from '@/features/dashboard/components/TopLeadsCard'
import { useAuth, useCrm, useRouter } from '@/hooks/useAppContexts'
import { formatCurrency } from '@/utils/formatters'
import './DashboardPage.css'

export function DashboardPage() {
  const { user } = useAuth()
  const { leads, deals, tasks } = useCrm()
  const { navigate } = useRouter()

  const metrics = useMemo(() => {
    const openDealValue = deals
      .filter((d) => d.stage !== 'Won' && d.stage !== 'Lost')
      .reduce((sum, d) => sum + d.value, 0)
    const tasksDueToday = tasks.filter(
      (t) => t.group === 'today' && !t.completed,
    ).length
    const overdueTasks = tasks.filter(
      (t) => t.group === 'overdue' && !t.completed,
    ).length

    return {
      leadCount: leads.length,
      openDealValue,
      tasksDueToday,
      overdueTasks,
    }
  }, [leads, deals, tasks])

  return (
    <div className="cl-dashboard">
      <PageHeader
        title="Sales Dashboard"
        subtitle={`Good morning, ${user?.firstName || 'Alex'}. Here's your sales overview.`}
      />

      <section className="cl-dashboard__kpis" aria-label="Key metrics">
        <KpiCard
          label="My Leads"
          value={metrics.leadCount}
          onClick={() => navigate(ROUTES.LEADS)}
        />
        <KpiCard
          label="Open Deal Value"
          value={formatCurrency(metrics.openDealValue)}
          onClick={() => navigate(ROUTES.PIPELINE)}
        />
        <KpiCard
          label="Tasks Due Today"
          value={metrics.tasksDueToday}
          onClick={() => navigate(ROUTES.TASKS)}
        />
        <KpiCard
          label="Overdue Tasks"
          value={metrics.overdueTasks}
          badgeVariant={metrics.overdueTasks > 0 ? 'danger' : undefined}
          onClick={() => navigate(ROUTES.TASKS)}
        />
      </section>

      <section className="cl-dashboard__mid">
        <DealsByStageChart deals={deals} />
        <FollowUpsCard tasks={tasks} />
      </section>

      <TopLeadsCard leads={leads} />
    </div>
  )
}
