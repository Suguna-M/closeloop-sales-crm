import { useEffect } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { ROUTES } from '@/config/constants'
import { useAuth, useRouter } from '@/hooks/useAppContexts'
import { CompaniesPage } from '@/pages/CompaniesPage'
import { ContactsPage } from '@/pages/ContactsPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { LeadsPage } from '@/pages/LeadsPage'
import { LoginPage } from '@/pages/LoginPage'
import { PipelinePage } from '@/pages/PipelinePage'
import { ReportsPage } from '@/pages/ReportsPage'
import { TasksPage } from '@/pages/TasksPage'

function renderAuthenticatedPage(path) {
  switch (path) {
    case ROUTES.LEADS:
      return <LeadsPage />
    case ROUTES.PIPELINE:
      return <PipelinePage />
    case ROUTES.TASKS:
      return <TasksPage />
    case ROUTES.CONTACTS:
      return <ContactsPage />
    case ROUTES.COMPANIES:
      return <CompaniesPage />
    case ROUTES.REPORTS:
      return <ReportsPage />
    case ROUTES.DASHBOARD:
    default:
      return <DashboardPage />
  }
}

export function AppRouter() {
  const { isAuthenticated } = useAuth()
  const { path, navigate } = useRouter()

  useEffect(() => {
    if (!isAuthenticated && path !== ROUTES.LOGIN) {
      navigate(ROUTES.LOGIN)
    } else if (isAuthenticated && path === ROUTES.LOGIN) {
      navigate(ROUTES.DASHBOARD)
    }
  }, [isAuthenticated, path, navigate])

  if (!isAuthenticated) {
    return <LoginPage />
  }

  return <AppShell>{renderAuthenticatedPage(path)}</AppShell>
}
