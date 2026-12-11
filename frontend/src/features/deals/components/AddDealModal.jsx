import { useState } from 'react'
import { Button, Input, Modal, Select } from '@/components/ui'
import { DEAL_STAGES, TEAM_OWNERS } from '@/config/constants'
import { useCrm } from '@/hooks/useAppContexts'

const INITIAL_FORM = {
  company: '',
  title: '',
  value: '100000',
  stage: 'Qualified',
  closeDate: 'May 24',
  owner: 'Alex Carter',
  contact: '',
  notes: '',
}

export function AddDealModal({ open, onClose }) {
  const { addDeal } = useCrm()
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
    if (!form.company.trim()) nextErrors.company = 'Company name is required.'
    if (Number(form.value) <= 0)
      nextErrors.value = 'Deal value must be greater than 0.'
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    addDeal(form)
    handleClose()
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Add Deal"
      footer={
        <>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" form="add-deal-form">
            Create Deal
          </Button>
        </>
      }
    >
      <form
        id="add-deal-form"
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <div className="cl-form-grid">
          <Input
            label="Company"
            placeholder="e.g. Orion Systems"
            value={form.company}
            error={errors.company}
            onChange={(e) => {
              setForm((p) => ({ ...p, company: e.target.value }))
              setErrors((p) => ({ ...p, company: '' }))
            }}
            required
          />
          <Input
            label="Deal Value (USD)"
            type="number"
            min="0"
            step="1000"
            value={form.value}
            error={errors.value}
            onChange={(e) => {
              setForm((p) => ({ ...p, value: e.target.value }))
              setErrors((p) => ({ ...p, value: '' }))
            }}
            required
          />
        </div>

        <div className="cl-form-grid">
          <Select
            label="Stage"
            size="lg"
            fullWidth
            value={form.stage}
            options={DEAL_STAGES.map((s) => s.id)}
            onChange={(e) => setForm((p) => ({ ...p, stage: e.target.value }))}
          />
          <Input
            label="Expected Close Date"
            placeholder="e.g. May 24"
            value={form.closeDate}
            onChange={(e) =>
              setForm((p) => ({ ...p, closeDate: e.target.value }))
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
            onChange={(e) => setForm((p) => ({ ...p, owner: e.target.value }))}
          />
          <Input
            label="Primary Contact"
            placeholder="e.g. Hannah Brooks"
            value={form.contact}
            onChange={(e) =>
              setForm((p) => ({ ...p, contact: e.target.value }))
            }
          />
        </div>

        <Input
          label="Notes"
          multiline
          placeholder="Key stakeholders, next milestone, blockers..."
          value={form.notes}
          onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
        />
      </form>
    </Modal>
  )
}
