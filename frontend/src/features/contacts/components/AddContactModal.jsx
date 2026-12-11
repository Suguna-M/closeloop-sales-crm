import { useState } from 'react'
import { Button, Input, Modal, Select } from '@/components/ui'
import { TEAM_OWNERS } from '@/config/constants'
import { useCrm } from '@/hooks/useAppContexts'

const INITIAL_FORM = {
  name: '',
  role: '',
  company: '',
  email: '',
  phone: '',
  owner: 'Alex Carter',
}

export function AddContactModal({ open, onClose }) {
  const { addContact } = useCrm()
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})

  const handleClose = () => {
    setForm(INITIAL_FORM)
    setErrors({})
    onClose()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Name is required.'
    if (!form.company.trim()) nextErrors.company = 'Company is required.'
    if (!form.email.trim()) nextErrors.email = 'Email is required.'
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    addContact(form)
    handleClose()
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Add Contact"
      footer={
        <>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" form="add-contact-form">
            Create Contact
          </Button>
        </>
      }
    >
      <form
        id="add-contact-form"
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <div className="cl-form-grid">
          <Input
            label="Full Name"
            placeholder="e.g. Elena Ross"
            value={form.name}
            error={errors.name}
            onChange={(e) => {
              setForm((p) => ({ ...p, name: e.target.value }))
              setErrors((p) => ({ ...p, name: '' }))
            }}
            required
          />
          <Input
            label="Job Title"
            placeholder="e.g. VP of Sales"
            value={form.role}
            onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
          />
        </div>
        <div className="cl-form-grid">
          <Input
            label="Company"
            placeholder="e.g. Acme Corp"
            value={form.company}
            error={errors.company}
            onChange={(e) => {
              setForm((p) => ({ ...p, company: e.target.value }))
              setErrors((p) => ({ ...p, company: '' }))
            }}
            required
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
        <div className="cl-form-grid">
          <Input
            label="Email"
            type="email"
            placeholder="name@company.com"
            value={form.email}
            error={errors.email}
            onChange={(e) => {
              setForm((p) => ({ ...p, email: e.target.value }))
              setErrors((p) => ({ ...p, email: '' }))
            }}
            required
          />
          <Input
            label="Phone"
            placeholder="+1 (555) 000-0000"
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
          />
        </div>
      </form>
    </Modal>
  )
}
