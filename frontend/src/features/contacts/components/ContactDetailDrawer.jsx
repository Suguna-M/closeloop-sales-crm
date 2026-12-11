import { useState } from 'react'
import { Button, Drawer, Input, Select } from '@/components/ui'
import { TEAM_OWNERS } from '@/config/constants'
import { useCrm } from '@/hooks/useAppContexts'

function ContactDetailContent({ contact, onClose }) {
  const { updateContact, deleteContact } = useCrm()
  const [form, setForm] = useState(() => ({ ...contact }))

  const handleSave = (event) => {
    event.preventDefault()
    updateContact(contact.id, form)
    onClose()
  }

  const handleDelete = () => {
    deleteContact(contact.id)
    onClose()
  }

  return (
    <Drawer
      open
      onClose={onClose}
      title={contact.name}
      subtitle={`${contact.role} · ${contact.company}`}
      footer={
        <>
          <Button variant="danger" size="sm" onClick={handleDelete}>
            Delete
          </Button>
          <div className="cl-drawer__actions">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" form="edit-contact-form" size="sm">
              Save changes
            </Button>
          </div>
        </>
      }
    >
      <form
        id="edit-contact-form"
        onSubmit={handleSave}
        style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <Input
          label="Full Name"
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          required
        />
        <div className="cl-form-grid">
          <Input
            label="Role"
            value={form.role}
            onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
          />
          <Input
            label="Company"
            value={form.company}
            onChange={(e) =>
              setForm((p) => ({ ...p, company: e.target.value }))
            }
            required
          />
        </div>
        <Input
          label="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          required
        />
        <div className="cl-form-grid">
          <Input
            label="Phone"
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
          />
          <Select
            label="Owner"
            size="lg"
            fullWidth
            value={form.owner}
            options={TEAM_OWNERS}
            onChange={(e) => setForm((p) => ({ ...p, owner: e.target.value }))}
          />
        </div>
      </form>
    </Drawer>
  )
}

export function ContactDetailDrawer({ contact, onClose }) {
  if (!contact) return null
  return (
    <ContactDetailContent key={contact.id} contact={contact} onClose={onClose} />
  )
}
