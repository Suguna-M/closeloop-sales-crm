export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  LEADS: '/leads',
  PIPELINE: '/pipeline',
  TASKS: '/tasks',
  CONTACTS: '/contacts',
  COMPANIES: '/companies',
  REPORTS: '/reports',
}

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', path: ROUTES.DASHBOARD },
  { id: 'leads', label: 'Leads', path: ROUTES.LEADS },
  { id: 'pipeline', label: 'Pipeline', path: ROUTES.PIPELINE },
  { id: 'tasks', label: 'Tasks', path: ROUTES.TASKS },
  { id: 'contacts', label: 'Contacts', path: ROUTES.CONTACTS },
  { id: 'companies', label: 'Companies', path: ROUTES.COMPANIES },
  { id: 'reports', label: 'Reports', path: ROUTES.REPORTS },
]

export const LEAD_STATUSES = ['New', 'Contacted', 'Qualified', 'Won', 'Lost']

export const LEAD_SOURCES = [
  'Website',
  'Referral',
  'LinkedIn',
  'Cold Email',
  'Trade Show',
]

export const SCORE_RANGES = [
  { value: 'high', label: 'High (80–100)' },
  { value: 'medium', label: 'Medium (50–79)' },
  { value: 'low', label: 'Low (0–49)' },
]

export const DEAL_STAGES = [
  { id: 'Qualified', label: 'Qualified', isClosed: false },
  { id: 'Proposal', label: 'Proposal', isClosed: false },
  { id: 'Negotiation', label: 'Negotiation', isClosed: false },
  { id: 'Won', label: 'Won', isClosed: true },
  { id: 'Lost', label: 'Lost', isClosed: true },
]

export const TASK_GROUPS = [
  { id: 'overdue', label: 'Overdue' },
  { id: 'today', label: 'Today' },
  { id: 'upcoming', label: 'Upcoming' },
]

export const TEAM_OWNERS = ['Alex Carter', 'Emily Davis', 'James Wilson']
