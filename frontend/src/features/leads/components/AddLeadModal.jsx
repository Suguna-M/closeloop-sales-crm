import { useState } from 'react'
import { Button, Input, Modal, Select } from '@/components/ui'
import { LEAD_SOURCES, LEAD_STATUSES, TEAM_OWNERS } from '@/config/constants'
import { useCrm } from '@/hooks/useAppContexts'

const INITIAL_FORM = {
  name: '',
  company: '',
  email: '',
  phone: '',
  source: 'Website',
  score: '75',
  owner: 'Alex Carter',
  status: 'New',
  notes: '',
}

export function AddLeadModal({ open, onClose }) {
  const { addLead } = useCrm()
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
    if (!form.name.trim()) nextErrors.name = 'Lead name is required.'
    if (!form.company.trim()) nextErrors.company = 'Company is required.'
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    addLead(form)
    handleClose()
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Add Lead"
      footer={
        <>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" form="add-lead-form">
            Create Lead
          </Button>
        </>
      }
    >
      <form
        id="add-lead-form"
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <div className="cl-form-grid">
          <Input
            label="Full Name"
            placeholder="e.g. Jordan Blake"
            value={form.name}
            error={errors.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }))
              setErrors((prev) => ({ ...prev, name: '' }))
            }}
            required
          />
          <Input
            label="Company"
            placeholder="e.g. Acme Corp"
            value={form.company}
            error={errors.company}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, company: e.target.value }))
              setErrors((prev) => ({ ...prev, company: '' }))
            }}
            required
          />
        </div>

        <div className="cl-form-grid">
          <Input
            label="Email"
            type="email"
            placeholder="name@company.com"
            value={form.email}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, email: e.target.value }))
            }
          />
          <Input
            label="Phone"
            placeholder="+1 (555) 000-0000"
            value={form.phone}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, phone: e.target.value }))
            }
          />
        </div>

        <div className="cl-form-grid">
          <Select
            label="Source"
            size="lg"
            fullWidth
            value={form.source}
            options={LEAD_SOURCES}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, source: e.target.value }))
            }
          />
          <Input
            label="Lead Score (0–100)"
            type="number"
            min="0"
            max="100"
            value={form.score}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, score: e.target.value }))
            }
          />
        </div>

        <div className="cl-form-grid">
          <Select
            label="Owner"
            size="lg"
            fullWidth
            value={form.owner}
            options={TEAM_OWNERS}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, owner: e.target.value }))
            }
          />
          <Select
            label="Status"
            size="lg"
            fullWidth
            value={form.status}
            options={LEAD_STATUSES}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, status: e.target.value }))
            }
          />
        </div>

        <Input
          label="Notes"
          multiline
          placeholder="Add context, budget, or next step..."
          value={form.notes}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, notes: e.target.value }))
          }
        />
      </form>
    </Modal>
  )
}
