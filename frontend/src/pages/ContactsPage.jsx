import { useMemo, useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button, Select } from '@/components/ui'
import { AddContactModal } from '@/features/contacts/components/AddContactModal'
import { ContactDetailDrawer } from '@/features/contacts/components/ContactDetailDrawer'
import { ContactsTable } from '@/features/contacts/components/ContactsTable'
import { useCrm, useRouter } from '@/hooks/useAppContexts'

export function ContactsPage() {
  const { contacts, globalSearch } = useCrm()
  const { routeState, clearRouteState } = useRouter()

  const [companyFilter, setCompanyFilter] = useState('all')
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [selectedContactId, setSelectedContactId] = useState(null)

  const activeContactId = selectedContactId ?? routeState?.openContactId ?? null

  const companyOptions = useMemo(() => {
    const names = Array.from(new Set(contacts.map((c) => c.company))).sort()
    return [
      { value: 'all', label: 'All Companies' },
      ...names.map((name) => ({ value: name, label: name })),
    ]
  }, [contacts])

  const filteredContacts = useMemo(() => {
    const query = globalSearch.trim().toLowerCase()
    return contacts.filter((contact) => {
      if (companyFilter !== 'all' && contact.company !== companyFilter) {
        return false
      }
      if (query) {
        const hay =
          `${contact.name} ${contact.role} ${contact.company} ${contact.email}`.toLowerCase()
        if (!hay.includes(query)) return false
      }
      return true
    })
  }, [contacts, companyFilter, globalSearch])

  const selectedContact = useMemo(
    () => contacts.find((c) => c.id === activeContactId) || null,
    [contacts, activeContactId],
  )

  return (
    <div>
      <PageHeader
        title="Contacts"
        actions={
          <Button onClick={() => setAddModalOpen(true)}>+ Add Contact</Button>
        }
      />

      <div className="cl-filter-bar">
        <Select
          aria-label="Filter contacts by company"
          value={companyFilter}
          options={companyOptions}
          onChange={(e) => setCompanyFilter(e.target.value)}
        />
        {companyFilter !== 'all' && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCompanyFilter('all')}
          >
            Reset filter
          </Button>
        )}
      </div>

      <ContactsTable
        contacts={filteredContacts}
        onSelectContact={(contact) => {
          if (routeState?.openContactId) clearRouteState()
          setSelectedContactId(contact.id)
        }}
      />

      <AddContactModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
      />

      <ContactDetailDrawer
        contact={selectedContact}
        onClose={() => {
          setSelectedContactId(null)
          if (routeState?.openContactId) clearRouteState()
        }}
      />
    </div>
  )
}
