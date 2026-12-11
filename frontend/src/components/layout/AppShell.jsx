import { useState } from 'react'
import { ToastContainer } from '@/components/ui'
import { AddContactModal } from '@/features/contacts/components/AddContactModal'
import { AddDealModal } from '@/features/deals/components/AddDealModal'
import { AddLeadModal } from '@/features/leads/components/AddLeadModal'
import { AddTaskModal } from '@/features/tasks/components/AddTaskModal'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import './AppShell.css'

export function AppShell({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [quickModal, setQuickModal] = useState(null)

  return (
    <div className="cl-shell">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="cl-shell__main">
        <Topbar
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onQuickCreate={(type) => setQuickModal(type)}
        />
        <main className="cl-shell__content">{children}</main>
      </div>

      <AddLeadModal
        open={quickModal === 'lead'}
        onClose={() => setQuickModal(null)}
      />
      <AddDealModal
        open={quickModal === 'deal'}
        onClose={() => setQuickModal(null)}
      />
      <AddTaskModal
        open={quickModal === 'task'}
        onClose={() => setQuickModal(null)}
      />
      <AddContactModal
        open={quickModal === 'contact'}
        onClose={() => setQuickModal(null)}
      />

      <ToastContainer />
    </div>
  )
}
