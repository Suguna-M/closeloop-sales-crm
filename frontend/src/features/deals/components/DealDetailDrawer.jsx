import { useState } from 'react'
import { Badge, Button, Drawer, Input, Select } from '@/components/ui'
import { DEAL_STAGES, TEAM_OWNERS } from '@/config/constants'
import { useCrm } from '@/hooks/useAppContexts'
import { formatCurrency } from '@/utils/formatters'

function DealDetailContent({ deal, onClose }) {
  const { updateDeal, deleteDeal } = useCrm()
  const [form, setForm] = useState(() => ({
    ...deal,
    value: String(deal.value),
  }))

  const handleSave = (event) => {
    event.preventDefault()
    updateDeal(deal.id, {
      ...form,
      value: Math.max(0, Number(form.value) || 0),
    })
    onClose()
  }

  const handleDelete = () => {
    deleteDeal(deal.id)
    onClose()
  }

  return (
    <Drawer
      open
      onClose={onClose}
      title={deal.company}
      subtitle={`${formatCurrency(deal.value)} · ${deal.stage}`}
      footer={
        <>
          <Button variant="danger" size="sm" onClick={handleDelete}>
            Delete
          </Button>
          <div className="cl-drawer__actions">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" form="edit-deal-form" size="sm">
              Save changes
            </Button>
          </div>
        </>
      }
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Badge
          variant={
            form.stage === 'Won'
              ? 'primary'
              : form.stage === 'Lost'
                ? 'danger'
                : 'lavender-soft'
          }
        >
          {form.stage}
        </Badge>
        <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
          Owner: {form.owner}
        </span>
      </div>

      <form
        id="edit-deal-form"
        onSubmit={handleSave}
        style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <Input
          label="Company"
          value={form.company}
          onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
          required
        />
        <div className="cl-form-grid">
          <Input
            label="Value (USD)"
            type="number"
            min="0"
            step="1000"
            value={form.value}
            onChange={(e) => setForm((p) => ({ ...p, value: e.target.value }))}
            required
          />
          <Select
            label="Stage"
            size="lg"
            fullWidth
            value={form.stage}
            options={DEAL_STAGES.map((s) => s.id)}
            onChange={(e) => setForm((p) => ({ ...p, stage: e.target.value }))}
          />
        </div>
        <div className="cl-form-grid">
          <Input
            label="Close Date"
            value={form.closeDate}
            onChange={(e) =>
              setForm((p) => ({ ...p, closeDate: e.target.value }))
            }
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
        <Input
          label="Primary Contact"
          value={form.contact || ''}
          onChange={(e) => setForm((p) => ({ ...p, contact: e.target.value }))}
        />
        <Input
          label="Notes"
          multiline
          value={form.notes || ''}
          onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
        />
      </form>
    </Drawer>
  )
}

export function DealDetailDrawer({ deal, onClose }) {
  if (!deal) return null
  return <DealDetailContent key={deal.id} deal={deal} onClose={onClose} />
}
